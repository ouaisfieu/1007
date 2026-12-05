// 1007 — graphe des réseaux, construit au build.
//
// Entrées : src/_data/reseaux.json (entités, affaires et liens sourcés), les dossiers
// (titre, date, statut, URL), les fiches acteurs, la grille pays (src/_data/pays.json),
// la chronologie (pour les affaires sans dossier) et la bibliographie (sources.json).
// Sortie : un objet { noeuds, liens, vue, … } avec une mise en page calculée une fois
// pour toutes (d3-force, déterministe) : le graphe est lisible sans JavaScript.
//
// Les contrôles qualité sont bloquants : le build échoue si un lien n'est pas sourcé,
// si un lien « établi » ne repose sur aucune source cotée A ou B, ou si un lien de mise
// en cause se présente comme plus certain que le dossier qui le documente.
import { readFileSync } from "node:fs";
import { forceSimulation, forceLink, forceManyBody, forceCollide, forceX, forceY } from "d3-force";

export const TYPES = {
  affaire: { label: "Affaire", pluriel: "Affaires" },
  etat: { label: "État étranger", pluriel: "États étrangers" },
  service: { label: "Service ou administration étrangère", pluriel: "Services et administrations étrangers" },
  belgique: { label: "Institution belge", pluriel: "Institutions belges" },
  international: { label: "Institution européenne ou internationale", pluriel: "Institutions européennes et internationales" },
  organisation: { label: "Entreprise, université ou ONG", pluriel: "Entreprises, universités, ONG" },
};

export const FAMILLES = {
  cause: "Mise en cause",
  cible: "Cibles et parties prenantes",
  reponse: "Détection et réponse",
  structure: "Liens institutionnels",
};

export const RELATIONS = {
  "mis-en-cause": { label: "Désigné comme auteur ou bénéficiaire", famille: "cause" },
  vecteur: { label: "Outil ou relais", famille: "cause" },
  cible: { label: "Visé", famille: "cible" },
  implique: { label: "Partie prenante", famille: "cible" },
  enquete: { label: "Enquête, poursuit ou juge", famille: "reponse" },
  detecte: { label: "Détecte, signale ou évalue", famille: "reponse" },
  riposte: { label: "Riposte : déjoue, expulse, sanctionne", famille: "reponse" },
  mediation: { label: "Médiateur", famille: "reponse" },
  revele: { label: "Révèle", famille: "reponse" },
  tutelle: { label: "Relève de", famille: "structure" },
  controle: { label: "Contrôle", famille: "structure" },
  appui: { label: "Alimente ou coopère avec", famille: "structure" },
};

// Statuts admis pour un lien (vocabulaire de src/_data/site.json) et certitude qui en découle.
const STATUTS_LIEN = ["etabli", "juge", "instruction", "classe", "attribue-presse", "allegation"];
const certitude = (statut) => (statut === "etabli" || statut === "juge" ? "etabli" : "presume");
export const CERTITUDES = {
  etabli: { label: "Lien établi", desc: "Fait public documenté par des sources primaires ou concordantes, ou décision de justice." },
  presume: { label: "Lien présumé", desc: "Enquête en cours, attribution par la presse, allégation ou procédure classée : rien n'est jugé." },
};

const lire = (p) => JSON.parse(readFileSync(p, "utf8"));

// Largeur approximative d'un libellé (police système, 12 px).
const LIBELLE_PX = 12;
const largeurTexte = (t) => Math.round(t.length * LIBELLE_PX * 0.56);

export function construireReseau(api) {
  const data = lire("src/_data/reseaux.json");
  const sources = lire("src/_data/sources.json");
  const chronologie = lire("src/_data/chronologie.json");
  const pays = lire("src/_data/pays.json");
  const site = lire("src/_data/site.json");

  const erreurs = [];
  const err = (m) => erreurs.push(m);
  const dossiers = new Map(api.getFilteredByGlob("src/dossiers/*.md").map((p) => [p.fileSlug, p]));
  const acteurs = new Map(api.getFilteredByGlob("src/acteurs/*.md").map((p) => [p.fileSlug, p]));
  const paysParId = new Map(pays.map((p) => [p.id, p]));

  const noeuds = [];
  const index = new Map();
  const ajouter = (n) => {
    if (!/^[a-z0-9-]+$/.test(n.id)) err(`identifiant invalide : « ${n.id} » (minuscules, chiffres, tirets)`);
    if (index.has(n.id)) err(`identifiant en double : ${n.id}`);
    index.set(n.id, n);
    noeuds.push(n);
  };

  // ---- Affaires : dossiers du site, ou événements de la chronologie ----------
  for (const a of data.affaires || []) {
    if (!a.court) err(`affaire ${a.id} : libellé court (« court ») manquant`);
    const d = dossiers.get(a.id);
    if (d) {
      const date = d.date.toISOString().slice(0, 10);
      ajouter({
        id: a.id, type: "affaire", label: a.court, titre: d.data.title, description: d.data.description,
        url: d.url, date, annee: Number(date.slice(0, 4)), periode: d.data.periode, statut: d.data.statut, dossier: true,
      });
      continue;
    }
    if (!a.evenements?.length) {
      err(`affaire ${a.id} : ni dossier src/dossiers/${a.id}.md, ni « evenements » de la chronologie`);
      continue;
    }
    const evts = a.evenements.map((date) => {
      const trouves = chronologie.filter((e) => e.date === date);
      if (trouves.length !== 1) err(`affaire ${a.id} : ${trouves.length} événement(s) de chronologie à la date ${date} (1 attendu)`);
      return trouves[0];
    }).filter(Boolean);
    if (!evts.length) continue;
    const dernier = evts[evts.length - 1];
    const liens = [...new Set(evts.map((e) => e.lien))];
    if (liens.length !== 1 || !liens[0]) err(`affaire ${a.id} : les événements doivent renvoyer à une même page`);
    ajouter({
      id: a.id, type: "affaire", label: a.court, titre: a.titre || dernier.titre, description: a.description || dernier.resume,
      url: a.url || liens[0], date: evts[0].date, annee: Number(evts[0].date.slice(0, 4)), periode: a.periode || "",
      statut: a.statut || dernier.statut, dossier: false,
    });
  }
  for (const slug of dossiers.keys()) {
    if (!index.has(slug)) console.warn(`[reseaux] le dossier ${slug} n'apparaît pas dans le graphe (src/_data/reseaux.json)`);
  }

  // ---- Entités : fiches acteurs et grille pays complètent les données --------
  for (const e of data.entites || []) {
    if (!TYPES[e.type] || e.type === "affaire") err(`entité ${e.id} : type inconnu (${e.type})`);
    if (!e.nom) err(`entité ${e.id} : nom manquant`);
    const fiche = acteurs.get(e.id);
    const p = paysParId.get(e.id);
    ajouter({
      id: e.id, type: e.type, label: e.nom, titre: e.titre || (fiche ? fiche.data.title : e.nom),
      description: e.description || (fiche ? fiche.data.description : p ? `Organisation du renseignement : ${p.architecture}` : ""),
      url: e.url || (fiche ? fiche.url : p ? p.url : ""),
    });
  }

  // ---- Liens sourcés ---------------------------------------------------------
  const refSource = (s, ctx) => {
    const [id, precision = ""] = Array.isArray(s) ? s : [s];
    const src = sources[id];
    if (!src) { err(`${ctx} : source inconnue ${id}`); return null; }
    return { id, precision, court: src.court, titre: src.titre, editeur: src.editeur, date: src.date, fiabilite: src.fiabilite, url: src.url, langue: src.langue };
  };
  const paires = new Set();
  const liens = [];
  (data.liens || []).forEach((l, i) => {
    const ctx = `lien ${l.de} → ${l.vers}`;
    const de = index.get(l.de);
    const vers = index.get(l.vers);
    const rel = RELATIONS[l.relation];
    if (!de) err(`${ctx} : origine inconnue`);
    if (!vers) err(`${ctx} : destination inconnue`);
    if (!rel) err(`${ctx} : relation inconnue (${l.relation})`);
    if (!STATUTS_LIEN.includes(l.statut)) err(`${ctx} : statut non admis pour un lien (${l.statut}) ; choisir parmi ${STATUTS_LIEN.join(", ")}`);
    if (!l.texte?.trim()) err(`${ctx} : texte manquant`);
    if (!l.sources?.length) err(`${ctx} : aucune source`);
    if (!de || !vers || !rel) return;
    if (de.type === "affaire") err(`${ctx} : l'origine d'un lien doit être une entité, pas une affaire`);
    if (rel.famille === "structure" && vers.type === "affaire") err(`${ctx} : une relation institutionnelle relie deux entités`);
    if (rel.famille !== "structure" && vers.type !== "affaire") err(`${ctx} : la relation « ${l.relation} » doit viser une affaire`);
    const cle = [l.de, l.vers].sort().join("|");
    if (paires.has(cle)) err(`${ctx} : lien en double (un seul lien par paire ; regrouper les faits dans le texte)`);
    paires.add(cle);

    const refs = (l.sources || []).map((s) => refSource(s, ctx)).filter(Boolean);
    const cert = certitude(l.statut);
    if (cert === "etabli" && !refs.some((s) => s.fiabilite === "A" || s.fiabilite === "B")) {
      err(`${ctx} : un lien établi doit reposer sur au moins une source cotée A ou B`);
    }
    // Présomption d'innocence : une mise en cause n'est jamais plus certaine que le dossier.
    if (rel.famille === "cause" && vers.dossier && cert === "etabli" && certitude(vers.statut) !== "etabli") {
      err(`${ctx} : mise en cause présentée comme établie alors que le dossier est au statut « ${vers.statut} »`);
    }
    let position = null;
    if (l.position) {
      if (!l.position.texte || !l.position.sources?.length) err(`${ctx} : position incomplète (texte et sources)`);
      position = { texte: l.position.texte, sources: (l.position.sources || []).map((s) => refSource(s, `${ctx} (position)`)).filter(Boolean) };
    }
    liens.push({
      i, de: l.de, vers: l.vers, relation: l.relation, relationLabel: rel.label, famille: rel.famille,
      statut: l.statut, certitude: cert, texte: l.texte, sources: refs, position,
    });
  });

  // ---- Degrés, orphelins ------------------------------------------------------
  for (const n of noeuds) n.degre = 0;
  for (const l of liens) { index.get(l.de).degre++; index.get(l.vers).degre++; }
  for (const n of noeuds) if (!n.degre) err(`${n.type === "affaire" ? "affaire" : "entité"} ${n.id} : aucun lien`);

  // ---- Dossiers thématiques : chaque thème désigne des nœuds du graphe ----------
  const themes = lire("src/_data/thematiques.json").themes || [];
  for (const t of themes) {
    const ctx = `thème ${t.id}`;
    if (!t.affaires?.length || t.affaires.length < 3) err(`${ctx} : au moins trois affaires attendues`);
    for (const id of t.affaires || []) if (index.get(id)?.type !== "affaire") err(`${ctx} : « ${id} » n'est pas une affaire du graphe`);
    for (const id of t.acteurs || []) if (!index.has(id) || index.get(id).type === "affaire") err(`${ctx} : « ${id} » n'est pas un acteur du graphe`);
    for (const id of t.exclure || []) if (!index.has(id)) err(`${ctx} : « ${id} » (exclure) est inconnu du graphe`);
    const membres = membresTheme(t, liens);
    for (const id of t.acteurs || []) {
      if (!liens.some((l) => (l.de === id || l.vers === id) && membres.has(l.de) && membres.has(l.vers))) {
        err(`${ctx} : l'acteur « ${id} » n'a aucun lien dans le sous-graphe du thème`);
      }
    }
  }

  if (erreurs.length) {
    throw new Error(`Graphe des réseaux (src/_data/reseaux.json) : ${erreurs.length} problème(s)\n- ${erreurs.join("\n- ")}`);
  }

  // ---- Mise en page (déterministe : d3-force utilise un générateur pseudo-aléatoire fixe) ----
  for (const n of noeuds) {
    n.r = n.type === "affaire" ? 7 : Math.round((5 + 2 * Math.sqrt(n.degre)) * 10) / 10;
    n.lw = largeurTexte(n.label);
  }
  miseEnPage(noeuds, liens);
  placerLibelles(noeuds);
  const vue = cadrer(noeuds);
  for (const l of liens) {
    const a = index.get(l.de), b = index.get(l.vers);
    Object.assign(l, { x1: a.x, y1: a.y, x2: b.x, y2: b.y });
    // Sources de la position qui ne figurent pas déjà parmi les sources du lien.
    l.sourcesPosition = l.position ? l.position.sources.filter((s) => !l.sources.some((t) => t.id === s.id)) : [];
  }

  // Ordre de lecture : affaires chronologiques, puis entités par type et par nom.
  const ordreType = Object.keys(TYPES);
  const affaires = noeuds.filter((n) => n.type === "affaire").sort((a, b) => a.date.localeCompare(b.date));
  const entites = noeuds.filter((n) => n.type !== "affaire")
    .sort((a, b) => ordreType.indexOf(a.type) - ordreType.indexOf(b.type) || a.label.localeCompare(b.label, "fr"));

  const statuts = Object.fromEntries(STATUTS_LIEN.map((s) => [s, site.statuts[s]]));
  const compte = (f) => liens.filter(f).length;
  const stats = {
    noeuds: noeuds.length, affaires: affaires.length, entites: entites.length, liens: liens.length,
    etablis: compte((l) => l.certitude === "etabli"), presumes: compte((l) => l.certitude === "presume"),
    sources: new Set(liens.flatMap((l) => l.sources.map((s) => s.id))).size,
  };
  const champs = (o, cles) => Object.fromEntries(cles.filter((k) => o[k] !== undefined && o[k] !== "").map((k) => [k, o[k]]));
  const sourceCourte = (s) => champs(s, ["court", "precision", "url", "fiabilite"]);
  // Données embarquées dans la page pour le JavaScript (« < » échappé pour la balise <script>).
  const client = {
    noeuds: noeuds.map((n) => champs(n, ["id", "type", "label", "titre", "description", "url", "annee", "periode", "statut", "degre", "x", "y"])),
    liens: liens.map((l) => ({
      ...champs(l, ["de", "vers", "relation", "famille", "statut", "certitude", "texte"]),
      sources: l.sources.map(sourceCourte),
      ...(l.position ? { position: { texte: l.position.texte, sources: l.position.sources.map(sourceCourte) } } : {}),
    })),
    types: TYPES, familles: FAMILLES, relations: RELATIONS, certitudes: CERTITUDES,
    statuts: Object.fromEntries(Object.entries(site.statuts).map(([k, v]) => [k, v.label])),
  };
  // Export ouvert : /reseaux/reseau.json
  const exporter = {
    titre: "1007 — graphe des réseaux du renseignement à Bruxelles",
    licence: "CC BY-SA 4.0 (contenu rédactionnel de 1007) ; les sources citées restent la propriété de leurs auteurs.",
    avertissement: "Un lien n'est pas une accusation. Les liens « presume » signalent une enquête en cours, une attribution par la presse, une allégation ou une procédure classée : les personnes et entités concernées sont présumées innocentes.",
    genere: new Date().toISOString().slice(0, 10),
    stats, types: TYPES, familles: FAMILLES, relations: RELATIONS, certitudes: CERTITUDES, statuts,
    noeuds: noeuds.map((n) => champs(n, ["id", "type", "label", "titre", "description", "url", "date", "periode", "statut", "degre"])),
    liens: liens.map((l) => champs(l, ["de", "vers", "relation", "famille", "statut", "certitude", "texte", "sources", "position"])),
  };
  // Pages du site qui ont un nœud à elles (dossier, fiche acteur, fiche pays) : lien « voir dans le graphe ».
  const parUrl = {};
  for (const n of noeuds) if (n.url && (n.type !== "affaire" || n.dossier) && !parUrl[n.url]) parUrl[n.url] = n.id;
  return {
    noeuds, liens, affaires, entites,
    index: Object.fromEntries(index), parUrl,
    vue,
    themes: Object.fromEntries(themes.map((t) => [t.id, sousGraphe(t, index, liens, data.affaires || [], chronologie)])),
    annees: { min: Math.min(...affaires.map((a) => a.annee)), max: Math.max(...affaires.map((a) => a.annee)) },
    stats, exporter,
    clientJson: JSON.stringify(client).replace(/</g, "\\u003c"),
    types: TYPES, familles: FAMILLES, relations: RELATIONS, certitudes: CERTITUDES, statuts,
  };
}

// Cadre : boîte englobante des nœuds et des libellés, avec une marge. Les coordonnées
// sont ramenées à l'origine et arrondies ; renvoie la taille de la vue.
function cadrer(noeuds, marge = 16) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const n of noeuds) {
    x0 = Math.min(x0, n.x - n.r, n.lx - (n.la === "end" ? n.lw : n.la === "middle" ? n.lw / 2 : 0));
    x1 = Math.max(x1, n.x + n.r, n.lx + (n.la === "start" ? n.lw : n.la === "middle" ? n.lw / 2 : 0));
    y0 = Math.min(y0, n.y - n.r, n.ly - LIBELLE_PX);
    y1 = Math.max(y1, n.y + n.r, n.ly + 4);
  }
  const arrondi = (v) => Math.round(v * 10) / 10;
  for (const n of noeuds) {
    n.x = arrondi(n.x - x0 + marge); n.y = arrondi(n.y - y0 + marge);
    n.lx = arrondi(n.lx - x0 + marge); n.ly = arrondi(n.ly - y0 + marge);
    n.tx = arrondi(n.lx - n.x); n.ty = arrondi(n.ly - n.y); // libellé, relatif au nœud
    n.zone = Math.max(n.r + 6, 13); // zone de clic, plus grande que la forme
    delete n.vx; delete n.vy; delete n.index;
  }
  return { w: Math.ceil(x1 - x0 + 2 * marge), h: Math.ceil(y1 - y0 + 2 * marge) };
}

// Sous-graphe d'un dossier thématique (src/_data/thematiques.json) : les affaires du thème,
// les acteurs qu'il désigne et tous les acteurs liés à ces affaires (sauf « exclure »),
// avec les liens qui les relient entre eux. Mise en page propre, calculée comme le graphe
// complet ; les degrés et la taille des ronds sont ceux du sous-graphe.
const CERTITUDE_AFFAIRE = { etabli: "etabli", juge: "etabli", "non-attribue": "nonAttribue", estimation: "nonAttribue" };
function membresTheme(theme, liens) {
  const exclure = new Set(theme.exclure || []);
  const ids = new Set([...(theme.affaires || []), ...(theme.acteurs || [])]);
  for (const l of liens) if (theme.affaires?.includes(l.vers) && !exclure.has(l.de)) ids.add(l.de);
  return ids;
}
function sousGraphe(theme, index, liens, affairesData, chronologie) {
  const ids = membresTheme(theme, liens);
  const noeuds = [...ids].map((id) => {
    const n = index.get(id);
    return { id, type: n.type, label: n.label, titre: n.titre, url: n.url, statut: n.statut, dossier: n.dossier, date: n.date, periode: n.periode, degre: 0 };
  });
  const parId = new Map(noeuds.map((n) => [n.id, n]));
  const sousLiens = liens
    .filter((l) => ids.has(l.de) && ids.has(l.vers))
    .map((l) => ({ de: l.de, vers: l.vers, famille: l.famille, certitude: l.certitude, statut: l.statut, relationLabel: l.relationLabel }));
  for (const l of sousLiens) { parId.get(l.de).degre++; parId.get(l.vers).degre++; }
  for (const n of noeuds) {
    n.r = n.type === "affaire" ? 7 : Math.round((5 + 2 * Math.sqrt(n.degre)) * 10) / 10;
    n.lw = largeurTexte(n.label);
  }
  miseEnPage(noeuds, sousLiens);
  placerLibelles(noeuds);
  const vue = cadrer(noeuds);
  for (const l of sousLiens) {
    const a = parId.get(l.de), b = parId.get(l.vers);
    Object.assign(l, { x1: a.x, y1: a.y, x2: b.x, y2: b.y });
  }
  // Affaires du thème, par date, et solidité de la base : combien sont établies ou jugées ?
  const affaires = theme.affaires.map((id) => parId.get(id)).sort((a, b) => a.date.localeCompare(b.date));
  const stats = { etabli: 0, presume: 0, nonAttribue: 0 };
  for (const a of affaires) stats[CERTITUDE_AFFAIRE[a.statut] || "presume"]++;
  // Repères : événements de la chronologie qui renvoient aux dossiers du thème, ou qui
  // définissent ses affaires sans dossier.
  const urlsDossiers = new Set(affaires.filter((a) => a.dossier).map((a) => a.url));
  const datesSansDossier = new Set(affairesData.filter((a) => theme.affaires.includes(a.id) && !index.get(a.id).dossier).flatMap((a) => a.evenements || []));
  const urlsSansDossier = new Set(affaires.filter((a) => !a.dossier).map((a) => a.url));
  const reperes = chronologie.filter((e) => urlsDossiers.has(e.lien) || (datesSansDossier.has(e.date) && urlsSansDossier.has(e.lien)));
  return { noeuds, liens: sousLiens, vue, affaires, stats, reperes };
}

// Mise en page par forces, en plusieurs essais : chaque essai part d'une position initiale
// différente (générateur pseudo-aléatoire à graine fixe, donc résultat identique à chaque
// build) et l'on garde celui qui produit le moins de croisements de liens.
const cacheMiseEnPage = new Map(); // en mode --serve, inutile de recalculer si la structure n'a pas changé

function miseEnPage(noeuds, liens) {
  const cle = JSON.stringify([noeuds.map((n) => [n.id, n.lw, n.degre]), liens.map((l) => [l.de, l.vers, l.famille])]);
  const connu = cacheMiseEnPage.get(cle);
  if (connu) { noeuds.forEach((n, i) => { [n.x, n.y] = connu[i]; }); return; }
  const essais = 24;
  let meilleur = null;
  for (let graine = 1; graine <= essais; graine++) {
    const alea = lcg(graine);
    for (const n of noeuds) { n.x = (alea() - 0.5) * 900; n.y = (alea() - 0.5) * 600; n.vx = n.vy = 0; }
    const sim = forceSimulation(noeuds)
      .randomSource(alea)
      .alphaDecay(0.012)
      .force("liens", forceLink(liens.map((l) => ({ source: l.de, target: l.vers, famille: l.famille })))
        .id((d) => d.id)
        .distance((l) => (l.famille === "structure" ? 50 : 75))
        .strength(0.55))
      .force("charge", forceManyBody().strength((d) => -200 - 40 * Math.sqrt(d.degre)))
      .force("collision", forceCollide((d) => d.r + 6 + d.lw * 0.36).strength(0.8).iterations(2))
      .force("x", forceX(0).strength(0.03))
      .force("y", forceY(0).strength(0.06))
      .stop();
    while (sim.alpha() > sim.alphaMin()) sim.tick();
    // Score : croisements de liens, plus une pénalité d'étendue pour garder le graphe compact.
    const xs = noeuds.map((n) => n.x), ys = noeuds.map((n) => n.y);
    const etendue = (Math.max(...xs) - Math.min(...xs) + 150) * (Math.max(...ys) - Math.min(...ys) + 40);
    const score = croisements(noeuds, liens) + etendue / 25000;
    if (!meilleur || score < meilleur.score) meilleur = { score, pos: noeuds.map((n) => [n.x, n.y]) };
  }
  noeuds.forEach((n, i) => { [n.x, n.y] = meilleur.pos[i]; });
  rapprocherIlots(noeuds, liens);
  cacheMiseEnPage.set(cle, noeuds.map((n) => [n.x, n.y]));
}

// Les composantes isolées (une affaire et ses seuls acteurs) sont repoussées loin du centre
// par les forces : on les rapproche pas à pas du reste du graphe, sans chevauchement.
function rapprocherIlots(noeuds, liens) {
  const voisins = new Map(noeuds.map((n) => [n.id, []]));
  for (const l of liens) { voisins.get(l.de).push(l.vers); voisins.get(l.vers).push(l.de); }
  const comp = new Map();
  const composantes = [];
  for (const n of noeuds) {
    if (comp.has(n.id)) continue;
    const ids = [n.id];
    comp.set(n.id, composantes.length);
    for (let k = 0; k < ids.length; k++) for (const v of voisins.get(ids[k])) if (!comp.has(v)) { comp.set(v, composantes.length); ids.push(v); }
    composantes.push(ids);
  }
  if (composantes.length < 2) return;
  const parId = new Map(noeuds.map((n) => [n.id, n]));
  const principale = composantes.reduce((a, b) => (b.length > a.length ? b : a));
  const centre = principale.reduce((c, id) => ({ x: c.x + parId.get(id).x / principale.length, y: c.y + parId.get(id).y / principale.length }), { x: 0, y: 0 });
  const ecart = (a, b) => Math.max(Math.abs(a.x - b.x) - (a.lw + b.lw) / 2 - 10, Math.abs(a.y - b.y) - 34);
  for (const ids of composantes) {
    if (ids === principale) continue;
    const membres = ids.map((id) => parId.get(id));
    const autres = noeuds.filter((n) => !ids.includes(n.id));
    const libre = () => membres.every((m) => autres.every((o) => ecart(m, o) > 0));
    for (let pas = 0; pas < 200; pas++) {
      const c = membres.reduce((acc, m) => ({ x: acc.x + m.x / membres.length, y: acc.y + m.y / membres.length }), { x: 0, y: 0 });
      const dx = centre.x - c.x, dy = centre.y - c.y, d = Math.hypot(dx, dy);
      if (d < 20) break;
      const ux = (dx / d) * 8, uy = (dy / d) * 8;
      membres.forEach((m) => { m.x += ux; m.y += uy; });
      if (!libre()) { membres.forEach((m) => { m.x -= ux; m.y -= uy; }); break; }
    }
  }
}

function lcg(graine) {
  let s = graine >>> 0;
  return () => ((s = (1664525 * s + 1013904223) >>> 0) / 4294967296);
}

function croisements(noeuds, liens) {
  const pos = new Map(noeuds.map((n) => [n.id, n]));
  const seg = liens.map((l) => [pos.get(l.de), pos.get(l.vers)]);
  const orient = (a, b, c) => Math.sign((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
  let n = 0;
  for (let i = 0; i < seg.length; i++) {
    for (let j = i + 1; j < seg.length; j++) {
      const [a, b] = seg[i], [c, d] = seg[j];
      if (a === c || a === d || b === c || b === d) continue;
      if (orient(a, b, c) !== orient(a, b, d) && orient(c, d, a) !== orient(c, d, b)) n++;
    }
  }
  return n;
}

// Placement glouton des libellés : pour chaque nœud (les plus connectés d'abord), on teste
// quatre positions (dessous, dessus, droite, gauche) et on garde celle qui chevauche le
// moins les libellés déjà placés et les autres nœuds.
function placerLibelles(noeuds) {
  const boites = [];
  const boite = (n, pos) => {
    const h = LIBELLE_PX + 2, w = n.lw + 4;
    switch (pos) {
      case "dessous": return { x: n.x - w / 2, y: n.y + n.r + 2, w, h, lx: n.x, ly: n.y + n.r + LIBELLE_PX, la: "middle" };
      case "dessus": return { x: n.x - w / 2, y: n.y - n.r - h - 2, w, h, lx: n.x, ly: n.y - n.r - 4, la: "middle" };
      case "droite": return { x: n.x + n.r + 3, y: n.y - h / 2, w, h, lx: n.x + n.r + 4, ly: n.y + LIBELLE_PX / 2 - 2, la: "start" };
      default: return { x: n.x - n.r - 3 - w, y: n.y - h / 2, w, h, lx: n.x - n.r - 4, ly: n.y + LIBELLE_PX / 2 - 2, la: "end" };
    }
  };
  const chevauche = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  const disques = noeuds.map((n) => ({ x: n.x - n.r, y: n.y - n.r, w: 2 * n.r, h: 2 * n.r, id: n.id }));
  const ordre = [...noeuds].sort((a, b) => b.degre - a.degre || (a.type === "affaire" ? -1 : 1));
  for (const n of ordre) {
    let meilleure = null, cout = Infinity;
    for (const pos of ["dessous", "dessus", "droite", "gauche"]) {
      const b = boite(n, pos);
      let c = pos === "dessous" ? 0 : 0.5;
      for (const o of boites) c += chevauche(b, o);
      for (const d of disques) if (d.id !== n.id) c += 2 * chevauche(b, d);
      if (c < cout) { cout = c; meilleure = b; }
    }
    boites.push(meilleure);
    Object.assign(n, { lx: meilleure.lx, ly: meilleure.ly, la: meilleure.la });
  }
}
