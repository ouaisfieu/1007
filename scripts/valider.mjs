// Contrôle qualité de 1007 : à lancer après `npm run build`.
// Vérifie la cohérence des données (sources, chronologie, lieux, fiches)
// et l'absence de liens internes cassés dans le site généré.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const erreurs = [];
const err = (m) => erreurs.push(m);
const lire = (p) => JSON.parse(readFileSync(p, "utf8"));

const sources = lire("src/_data/sources.json");
const chronologie = lire("src/_data/chronologie.json");
const lieux = lire("src/_data/lieux.json");
const site = lire("src/_data/site.json");
const pays = lire("src/_data/pays.json");
const quiz = lire("src/_data/quiz.json");
const vulnerabilites = lire("src/_data/vulnerabilites.json");
const prospective = lire("src/_data/prospective.json");
const thematiques = lire("src/_data/thematiques.json");

// 1. Sources
const TYPES = ["officiel", "juridique", "academique", "presse", "ong", "encyclopedie", "partie"];
for (const [id, s] of Object.entries(sources)) {
  for (const champ of ["court", "titre", "editeur", "date", "type", "fiabilite", "langue", "url"]) {
    if (!s[champ]) err(`source ${id} : champ « ${champ} » manquant`);
  }
  if (s.url && !/^https:\/\//.test(s.url)) err(`source ${id} : l'URL doit commencer par https://`);
  if (s.fiabilite && !/^[A-F]$/.test(s.fiabilite)) err(`source ${id} : fiabilité invalide (${s.fiabilite})`);
  if (s.type && !TYPES.includes(s.type)) err(`source ${id} : type inconnu (${s.type})`);
}

// 2. Chronologie
for (const e of chronologie) {
  const n = `chronologie « ${e.titre} »`;
  if (!/^\d{4}(-\d{2}(-\d{2})?)?$/.test(e.date)) err(`${n} : date invalide`);
  if (!site.categories[e.categorie]) err(`${n} : catégorie inconnue`);
  if (!site.statuts[e.statut]) err(`${n} : statut inconnu`);
  if (!e.sources?.length) err(`${n} : aucune source`);
  for (const id of e.sources || []) if (!sources[id]) err(`${n} : source inconnue ${id}`);
}
const dates = chronologie.map((e) => e.date);
if (dates.join() !== [...dates].sort().join()) err("chronologie : les événements doivent être triés par date");

// 3. Fiches Markdown : front matter minimal et au moins une source pour les dossiers et analyses
const fm = (txt) => (txt.match(/^---\n([\s\S]*?)\n---/) || [])[1] || "";
for (const dossier of ["dossiers", "analyses", "acteurs", "methode", "parcours", "comparer", "vulnerabilites", "prospective", "themes"]) {
  for (const f of readdirSync(join("src", dossier)).filter((f) => f.endsWith(".md"))) {
    const txt = readFileSync(join("src", dossier, f), "utf8");
    const meta = fm(txt);
    if (!/^title:/m.test(meta)) err(`${dossier}/${f} : title manquant`);
    if (!/^description:/m.test(meta)) err(`${dossier}/${f} : description manquante`);
    if (dossier === "dossiers") {
      const st = (meta.match(/^statut:\s*(\S+)/m) || [])[1];
      if (!site.statuts[st]) err(`${dossier}/${f} : statut absent ou inconnu`);
    }
    if (["dossiers", "analyses", "acteurs", "parcours", "comparer", "vulnerabilites", "prospective", "themes"].includes(dossier) && !/\{% src /.test(txt)) err(`${dossier}/${f} : aucune source citée`);
    if (dossier === "vulnerabilites") {
      if (!/^ordre:/m.test(meta)) err(`vulnerabilites/${f} : ordre manquant`);
      const dom = (meta.match(/^domaine:\s*"?([^"\n]+)"?/m) || [])[1];
      if (dom && !vulnerabilites.domaines.some((d) => d.id === dom)) err(`vulnerabilites/${f} : domaine inconnu ${dom}`);
    }
    if (dossier === "parcours") {
      const id = f.replace(/\.md$/, "");
      if (!/^ordre:/m.test(meta)) err(`parcours/${f} : ordre manquant`);
      if (!quiz[id]) err(`parcours/${f} : aucun quiz « ${id} » dans quiz.json`);
      else if (!txt.includes(`{% quiz "${id}" %}`)) err(`parcours/${f} : le quiz « ${id} » n'est pas inséré`);
    }
    for (const m of txt.matchAll(/\{% src "([^"]+)"/g)) if (!sources[m[1]]) err(`${dossier}/${f} : source inconnue ${m[1]}`);
  }
}

// 3 ter. Grille comparative des modèles nationaux (src/_data/pays.json)
const CHAMPS_PAYS = ["id", "nom", "url", "famille", "architecture", "controle", "autorisation", "registre", "moyens", "sources"];
const idsPays = new Set();
for (const p of pays) {
  const n = `pays « ${p.nom || p.id} »`;
  for (const c of CHAMPS_PAYS) if (!p[c] || (Array.isArray(p[c]) && !p[c].length)) err(`${n} : champ « ${c} » manquant`);
  if (idsPays.has(p.id)) err(`${n} : identifiant en double`);
  idsPays.add(p.id);
  if (p.url !== `/comparer/${p.id}/`) err(`${n} : l'URL doit être /comparer/${p.id}/`);
  if (!existsSync(join("src", "comparer", `${p.id}.md`))) err(`${n} : fiche src/comparer/${p.id}.md introuvable`);
  for (const id of p.sources || []) if (!sources[id]) err(`${n} : source inconnue ${id}`);
  if (p.capitaleHote) for (const c of ["ville", "protectionPenale", "posture"]) if (!p.capitaleHote[c]) err(`${n} : capitaleHote.${c} manquant`);
}

// 3 quater. Matrice de vulnérabilité (src/_data/vulnerabilites.json)
const idsVuln = new Set();
const note = (v) => Number.isInteger(v) && v >= 1 && v <= 5;
for (const d of vulnerabilites.domaines || []) {
  const n = `vulnérabilité « ${d.titre || d.id} »`;
  for (const c of ["id", "titre", "url", "resume", "competences", "sources"]) if (!d[c] || (Array.isArray(d[c]) && !d[c].length)) err(`${n} : champ « ${c} » manquant`);
  if (idsVuln.has(d.id)) err(`${n} : identifiant en double`);
  idsVuln.add(d.id);
  if (d.url !== `/vulnerabilites/${d.id}/`) err(`${n} : l'URL doit être /vulnerabilites/${d.id}/`);
  if (!existsSync(join("src", "vulnerabilites", `${d.id}.md`))) err(`${n} : fiche src/vulnerabilites/${d.id}.md introuvable`);
  for (const c of ["exposition", "fragilite", "capacite"]) if (!note(d[c])) err(`${n} : ${c} doit être un entier de 1 à 5`);
  if (!["hausse", "stable", "baisse"].includes(d.tendance)) err(`${n} : tendance inconnue (${d.tendance})`);
  if (!["elevee", "moderee", "faible"].includes(d.confiance)) err(`${n} : confiance inconnue (${d.confiance})`);
  for (const id of d.sources || []) if (!sources[id]) err(`${n} : source inconnue ${id}`);
}
for (const g of vulnerabilites.corpus || []) {
  if (!g.groupe || !g.sources?.length) err(`corpus « ${g.groupe} » : groupe ou sources manquants`);
  for (const id of g.sources || []) if (!sources[id]) err(`corpus « ${g.groupe} » : source inconnue ${id}`);
}

// 3 quinquies. Prospective (src/_data/prospective.json) : scénarios, moteurs, indicateurs, robustesse
{
  const P = prospective;
  const n = (m) => `prospective : ${m}`;
  const poles = Object.fromEntries(Object.entries(P.axes || {}).map(([a, ax]) => [a, Object.keys(ax.poles || {})]));
  if (!poles.alliance?.length || !poles.union?.length) err(n("les axes « alliance » et « union » doivent définir leurs pôles"));
  const idsSc = new Set();
  const quadrants = new Set();
  for (const sc of P.scenarios || []) {
    const ns = `scénario « ${sc.titre || sc.id} »`;
    for (const c of ["id", "code", "titre", "url", "alliance", "union", "accroche", "menace", "risquePropre", "domaines"]) if (!sc[c] || (Array.isArray(sc[c]) && !sc[c].length)) err(n(`${ns} : champ « ${c} » manquant`));
    if (idsSc.has(sc.id)) err(n(`${ns} : identifiant en double`));
    idsSc.add(sc.id);
    if (sc.url !== `/prospective/${sc.id}/`) err(n(`${ns} : l'URL doit être /prospective/${sc.id}/`));
    const fiche = join("src", "prospective", `${sc.id}.md`);
    if (!existsSync(fiche)) err(n(`${ns} : fiche ${fiche} introuvable`));
    else if (!new RegExp(`^scenario:\\s*"?${sc.id}"?\\s*$`, "m").test(fm(readFileSync(fiche, "utf8")))) err(n(`${ns} : le front matter de la fiche doit contenir « scenario: ${sc.id} »`));
    if (!poles.alliance?.includes(sc.alliance)) err(n(`${ns} : pôle « alliance » inconnu (${sc.alliance})`));
    if (!poles.union?.includes(sc.union)) err(n(`${ns} : pôle « union » inconnu (${sc.union})`));
    const q = `${sc.alliance}/${sc.union}`;
    if (quadrants.has(q)) err(n(`${ns} : deux scénarios occupent le même quadrant (${q})`));
    quadrants.add(q);
    for (const d of sc.domaines || []) {
      if (!vulnerabilites.domaines.some((v) => v.id === d.id)) err(n(`${ns} : domaine de vulnérabilité inconnu ${d.id}`));
      if (!P.pressions?.[d.pression]) err(n(`${ns} : pression inconnue (${d.pression}) pour ${d.id}`));
      if (!d.pourquoi) err(n(`${ns} : justification manquante pour ${d.id}`));
    }
  }
  if (quadrants.size !== (poles.alliance?.length || 0) * (poles.union?.length || 0)) err(n("les scénarios doivent couvrir chaque quadrant de la matrice"));
  const note15 = (v) => Number.isInteger(v) && v >= 1 && v <= 5;
  for (const m of P.moteurs || []) {
    const nm = `moteur « ${m.titre || m.id} »`;
    for (const c of ["id", "titre", "categorie", "statut", "etat", "sources"]) if (!m[c] || (Array.isArray(m[c]) && !m[c].length)) err(n(`${nm} : champ « ${c} » manquant`));
    if (!P.statutsMoteurs?.[m.statut]) err(n(`${nm} : statut inconnu (${m.statut})`));
    for (const c of ["impact", "incertitude"]) if (!note15(m[c])) err(n(`${nm} : ${c} doit être un entier de 1 à 5`));
    for (const id of m.sources || []) if (!sources[id]) err(n(`${nm} : source inconnue ${id}`));
  }
  const idsInd = new Set();
  for (const i of P.indicateurs || []) {
    const ni = `indicateur ${i.id || "?"}`;
    for (const c of ["id", "famille", "libelle", "signal", "seuil", "ouRegarder", "etat", "constat"]) if (!i[c]) err(n(`${ni} : champ « ${c} » manquant`));
    if (idsInd.has(i.id)) err(n(`${ni} : identifiant en double`));
    idsInd.add(i.id);
    if (!P.familles?.[i.famille]) err(n(`${ni} : famille inconnue (${i.famille})`));
    if (poles[i.famille] && !poles[i.famille].includes(i.pole)) err(n(`${ni} : pôle inconnu pour l'axe ${i.famille} (${i.pole})`));
    if (!poles[i.famille] && i.pole) err(n(`${ni} : seuls les indicateurs d'axe portent un pôle`));
    if (!P.etats?.[i.etat]) err(n(`${ni} : état inconnu (${i.etat})`));
    if (!Array.isArray(i.scenarios)) err(n(`${ni} : « scenarios » doit être une liste`));
    for (const sid of i.scenarios || []) if (!idsSc.has(sid)) err(n(`${ni} : scénario inconnu ${sid}`));
    if (!Array.isArray(i.sources)) err(n(`${ni} : « sources » doit être une liste`));
    else if (!i.sources.length && !["absent", "a-venir"].includes(i.etat)) err(n(`${ni} : un état « ${i.etat} » doit être sourcé`));
    for (const id of i.sources || []) if (!sources[id]) err(n(`${ni} : source inconnue ${id}`));
    if (i.reco && !(P.robustesse || []).some((r) => r.id === i.reco)) err(n(`${ni} : recommandation inconnue ${i.reco}`));
  }
  for (const sc of P.scenarios || []) if (!(P.indicateurs || []).some((i) => i.scenarios?.includes(sc.id))) err(n(`scénario ${sc.id} : aucun indicateur d'alerte`));
  for (const r of [...(P.robustesse || []), ...(P.pistes || [])]) {
    if (!r.id || !r.titre) err(n(`mesure ${r.id || "?"} : identifiant ou titre manquant`));
    for (const sid of idsSc) if (!P.notesRobustesse?.[r.notes?.[sid]]) err(n(`mesure ${r.id} : note absente ou inconnue pour le scénario ${sid}`));
  }
}

// 3 sexies. Dossiers thématiques (src/_data/thematiques.json + src/themes/<id>.md).
// Les identifiants d'affaires et d'acteurs sont contrôlés au build par lib/reseaux.js.
{
  const n = (m) => `thèmes : ${m}`;
  const ids = new Set();
  const familles = Object.keys(thematiques.familles || {});
  for (const t of thematiques.themes || []) {
    const nt = `thème « ${t.court || t.id} »`;
    for (const c of ["id", "court", "famille", "affaires", "vulnerabilites"]) if (!t[c] || (Array.isArray(t[c]) && !t[c].length)) err(n(`${nt} : champ « ${c} » manquant`));
    if (ids.has(t.id)) err(n(`${nt} : identifiant en double`));
    ids.add(t.id);
    if (!familles.includes(t.famille)) err(n(`${nt} : famille inconnue (${t.famille})`));
    for (const v of t.vulnerabilites || []) if (!vulnerabilites.domaines.some((d) => d.id === v)) err(n(`${nt} : domaine de vulnérabilité inconnu ${v}`));
    const fiche = join("src", "themes", `${t.id}.md`);
    if (!existsSync(fiche)) { err(n(`${nt} : fiche ${fiche} introuvable`)); continue; }
    const txt = readFileSync(fiche, "utf8");
    const meta = fm(txt);
    if (!new RegExp(`^theme:\\s*"?${t.id}"?\\s*$`, "m").test(meta)) err(n(`${nt} : le front matter de la fiche doit contenir « theme: ${t.id} »`));
    if (!/^ordre:/m.test(meta)) err(n(`${nt} : ordre manquant`));
    if (!/\{% jugement /.test(txt)) err(n(`${nt} : la synthèse doit formuler au moins un jugement qualifié`));
    if (!/^## Ce qui manque/m.test(txt)) err(n(`${nt} : section « Ce qui manque pour juger » absente`));
  }
  for (const f of readdirSync(join("src", "themes")).filter((f) => f.endsWith(".md"))) {
    if (!ids.has(f.replace(/\.md$/, ""))) err(n(`themes/${f} : aucune entrée dans thematiques.json`));
  }
  for (const e of thematiques.ecartes || []) if (!e.titre || !e.raison) err(n(`thème écarté « ${e.titre || "?"} » : titre ou raison manquant`));
}

// 3 bis. Quiz du parcours : réponses valides, sources existantes
for (const [id, q] of Object.entries(quiz)) {
  if (!q.titre || !q.questions?.length) err(`quiz ${id} : titre ou questions manquants`);
  (q.questions || []).forEach((x, i) => {
    const n = `quiz ${id}, question ${i + 1}`;
    if (!x.q || !x.explication) err(`${n} : énoncé ou explication manquant`);
    if (!Array.isArray(x.choix) || x.choix.length < 2) err(`${n} : au moins deux choix requis`);
    if (!Number.isInteger(x.bonne) || x.bonne < 0 || x.bonne >= (x.choix || []).length) err(`${n} : bonne réponse invalide`);
    for (const s of x.sources || []) {
      const sid = Array.isArray(s) ? s[0] : s;
      if (!sources[sid]) err(`${n} : source inconnue ${sid}`);
    }
  });
}

// 4. Site généré : liens internes
if (!existsSync("_site")) {
  err("_site introuvable : lancer `npm run build` avant la validation");
} else {
  const prefixe = (process.env.PATH_PREFIX || "/").replace(/\/$/, "");
  const fichiers = [];
  const parcourir = (d) => readdirSync(d).forEach((f) => {
    const p = join(d, f);
    statSync(p).isDirectory() ? parcourir(p) : p.endsWith(".html") && fichiers.push(p);
  });
  parcourir("_site");
  const existe = (url) => {
    let chemin = url.split("#")[0].split("?")[0];
    if (prefixe && chemin.startsWith(prefixe)) chemin = chemin.slice(prefixe.length);
    const p = join("_site", decodeURIComponent(chemin));
    return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, "index.html")));
  };
  for (const f of fichiers) {
    const html = readFileSync(f, "utf8");
    for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const url = m[1];
      if (url.startsWith("//") || url.includes("/pagefind/")) continue;
      if (!existe(url)) err(`${f} : lien interne cassé ${url}`);
    }
  }
  for (const l of lieux) for (const [, u] of l.liens) if (!existe(u)) err(`lieu ${l.id} : lien cassé ${u}`);
  for (const e of chronologie) if (e.lien && !existe(e.lien)) err(`chronologie « ${e.titre} » : lien cassé ${e.lien}`);
}

if (erreurs.length) {
  console.error(`✗ ${erreurs.length} problème(s) :\n- ` + erreurs.join("\n- "));
  process.exit(1);
}
console.log(`✓ Validation réussie : ${Object.keys(sources).length} sources, ${chronologie.length} événements, ${lieux.length} lieux, ${vulnerabilites.domaines.length} domaines de vulnérabilité.`);
