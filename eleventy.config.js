import { HtmlBasePlugin } from "@11ty/eleventy";
import { readFileSync } from "node:fs";
import markdownIt from "markdown-it";
import { construireReseau } from "./lib/reseaux.js";

const md = markdownIt({ html: true, typographer: false });

const sources = JSON.parse(readFileSync("src/_data/sources.json", "utf8"));
const glossaire = JSON.parse(readFileSync("src/_data/glossaire.json", "utf8"));
const quiz = JSON.parse(readFileSync("src/_data/quiz.json", "utf8"));

// Échelle de probabilité estimative (alignée sur les bandes de l'ICD 203 américaine)
const PROBA = {
  "presque-impossible": { label: "Presque impossible", range: "1–5 %" },
  "tres-improbable": { label: "Très improbable", range: "5–20 %" },
  "improbable": { label: "Improbable", range: "20–45 %" },
  "chances-egales": { label: "Chances à peu près égales", range: "45–55 %" },
  "probable": { label: "Probable", range: "55–80 %" },
  "tres-probable": { label: "Très probable", range: "80–95 %" },
  "presque-certain": { label: "Presque certain", range: "95–99 %" },
};
const CONFIANCE = {
  elevee: "Confiance élevée",
  moderee: "Confiance modérée",
  faible: "Confiance faible",
};

const esc = (s = "") =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "node_modules/leaflet/dist": "assets/vendor/leaflet" });

  // ---- Collections -------------------------------------------------------
  const byOrder = (a, b) => (a.data.ordre ?? 99) - (b.data.ordre ?? 99) || a.data.title.localeCompare(b.data.title, "fr");
  const parDateDesc = (a, b) => b.date - a.date;
  for (const section of ["methode", "acteurs", "dossiers", "analyses", "parcours", "comparer", "vulnerabilites", "themes"]) {
    eleventyConfig.addCollection(section, (api) =>
      api
        .getFilteredByGlob(`src/${section}/*.md`)
        .filter((p) => !/index\.(md|njk)$/.test(p.inputPath))
        .sort(section === "dossiers" || section === "analyses" ? parDateDesc : byOrder)
    );
  }
  eleventyConfig.addCollection("fiches", (api) =>
    api.getAll().filter((p) => p.data.title && p.url && !p.data.excludeFromIndex)
  );
  // Graphe des réseaux : données sourcées de src/_data/reseaux.json, mise en page calculée
  // au build et contrôles qualité bloquants (voir lib/reseaux.js).
  eleventyConfig.addCollection("reseau", (api) => construireReseau(api));

  // ---- Références aux sources -------------------------------------------
  // {% src "id" %} -> appel de note cliquable ; la liste est générée en bas de page.
  const appelSource = (id, precision = "") => {
    const s = sources[id];
    if (!s) throw new Error(`Source inconnue : ${id}`);
    const p = precision ? `, ${esc(precision)}` : "";
    return `<a class="ref" data-src="${id}" href="#src-${id}" title="${esc(s.titre)}">[${esc(s.court)}${p}]</a>`;
  };
  eleventyConfig.addShortcode("src", appelSource);
  eleventyConfig.addFilter("sourcesCitees", (html = "") => {
    const ids = [...new Set([...String(html).matchAll(/data-src="([^"]+)"/g)].map((m) => m[1]))];
    return ids.map((id) => ({ id, ...sources[id] }));
  });

  // ---- Jugements clés -----------------------------------------------------
  eleventyConfig.addPairedShortcode("jugement", (content, proba, confiance, ref = "") => {
    const p = PROBA[proba];
    if (!p) throw new Error(`Probabilité inconnue : ${proba}`);
    if (!CONFIANCE[confiance]) throw new Error(`Confiance inconnue : ${confiance}`);
    return `<div class="jugement jugement--${confiance}">
<div class="jugement__meta">${ref ? `<span class="jugement__ref">${esc(ref)}</span>` : ""}
<a href="/methode/probabilites/" class="badge badge--proba" title="${p.range}">${p.label} <small>(${p.range})</small></a>
<a href="/a-propos/#confiance" class="badge badge--conf-${confiance}">${CONFIANCE[confiance]}</a></div>
<div class="jugement__texte">${md.render(content.trim())}</div></div>`;
  });

  // Encadré générique : {% encadre "attention", "Titre" %}…{% endencadre %}
  eleventyConfig.addPairedShortcode("encadre", (content, type = "info", titre = "") =>
    `<aside class="encadre encadre--${type}">${titre ? `<p class="encadre__titre">${esc(titre)}</p>` : ""}${md.render(content.trim())}</aside>`
  );

  // Terme du glossaire avec infobulle : {% terme "humint" %} ou {% terme "humint", "texte affiché" %}
  eleventyConfig.addShortcode("terme", (id, texte) => {
    const g = glossaire.find((t) => t.id === id);
    if (!g) throw new Error(`Terme de glossaire inconnu : ${id}`);
    return `<a class="terme" href="/glossaire/#${id}" data-def="${esc(g.definition)}">${esc(texte || g.terme)}</a>`;
  });

  // ---- Quiz du parcours ---------------------------------------------------
  // {% quiz "module" %} : questions tirées de src/_data/quiz.json. Les explications
  // peuvent citer des sources (champ "sources"), ajoutées à la bibliographie de la page.
  eleventyConfig.addShortcode("quiz", (id) => {
    const q = quiz[id];
    if (!q) throw new Error(`Quiz inconnu : ${id}`);
    const questions = q.questions.map((x, i) => {
      if (!(x.bonne >= 0 && x.bonne < x.choix.length)) throw new Error(`Quiz ${id}, question ${i + 1} : réponse invalide`);
      const refs = (x.sources || []).map((s) => (Array.isArray(s) ? appelSource(...s) : appelSource(s))).join(" ");
      const choix = x.choix
        .map((c, j) => `<label><input type="radio" name="${id}-${i}" value="${j}"> ${md.renderInline(c)}</label>`)
        .join("");
      return `<fieldset class="quiz__q" data-bonne="${x.bonne}"><legend>${i + 1}. ${md.renderInline(x.q)}</legend>${choix}<div class="quiz__expl" hidden data-pagefind-ignore><p>${md.renderInline(x.explication)}${refs ? " " + refs : ""}</p></div></fieldset>`;
    });
    return `<form class="quiz outil" data-quiz="${id}" data-pagefind-ignore><p class="quiz__titre">Quiz : ${esc(q.titre)}</p>${questions.join("")}<p><button type="submit">Vérifier mes réponses</button> <button type="reset" class="secondaire">Recommencer</button></p><p class="quiz__score resultat" hidden aria-live="polite"></p></form>`;
  });

  // ---- Filtres utilitaires ----------------------------------------------
  eleventyConfig.addFilter("dateFr", (d) => {
    if (!d) return "";
    const s = d instanceof Date ? d.toISOString().slice(0, 10) : String(d);
    const [y, m, j] = s.split("-");
    const mois = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
    if (j) return `${Number(j)} ${mois[Number(m) - 1]} ${y}`;
    if (m) return `${mois[Number(m) - 1]} ${y}`;
    return y;
  });
  eleventyConfig.addFilter("confianceLabel", (c) => CONFIANCE[c] || c);
  eleventyConfig.addFilter("probaLabel", (p) => PROBA[p]?.label || p);
  eleventyConfig.addFilter("head", (arr = [], n) => arr.slice(0, n));
  eleventyConfig.addFilter("nbQuestions", (q = {}) => Object.values(q).reduce((n, x) => n + x.questions.length, 0));
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));
  eleventyConfig.addFilter("sourceById", (id) => ({ id, ...sources[id] }));
  eleventyConfig.addFilter("where", (arr = [], key, val) => arr.filter((x) => x[key] === val));
  // Dossiers thématiques qui reprennent une fiche : un dossier (par son identifiant) ou une
  // fiche de vulnérabilité (par son domaine). Données : src/_data/thematiques.json.
  eleventyConfig.addFilter("themesPour", (themes = [], type, slug, domaine) =>
    themes.filter((t) => (type === "dossier" && t.affaires.includes(slug)) || (type === "vulnerabilite" && domaine && t.vulnerabilites.includes(domaine)))
  );
  eleventyConfig.addFilter("nbThemes", (themes = [], affaire) => themes.filter((t) => t.affaires.includes(affaire)).length);
  // Autres thèmes qui partagent des affaires avec un thème donné, du plus proche au plus lointain.
  eleventyConfig.addFilter("croisements", (themes = [], id) => {
    const t = themes.find((x) => x.id === id);
    if (!t) return [];
    return themes
      .filter((x) => x.id !== id)
      .map((x) => ({ id: x.id, court: x.court, communes: x.affaires.filter((a) => t.affaires.includes(a)) }))
      .filter((x) => x.communes.length)
      .sort((a, b) => b.communes.length - a.communes.length || a.court.localeCompare(b.court, "fr"));
  });
  eleventyConfig.addFilter("sortBy", (arr = [], key) => [...arr].sort((a, b) => String(a[key]).localeCompare(String(b[key]), "fr")));

  // ---- Prospective --------------------------------------------------------
  // {{ notes | compterNotes("decisive") }} : nombre de futurs où une mesure obtient
  // l'une des notes demandées (test de robustesse, src/_data/prospective.json).
  eleventyConfig.addFilter("compterNotes", (notes = {}, ...valeurs) =>
    Object.values(notes).filter((v) => valeurs.includes(v)).length
  );

  // ---- Matrice de vulnérabilité ------------------------------------------
  // Score = exposition + fragilité + (6 − capacité de réponse), de 3 à 15.
  // Les seuils sont une convention de lecture de 1007, pas une norme.
  const NIVEAUX_VULN = [
    { cle: "faible", label: "Faible", min: 3 },
    { cle: "moderee", label: "Modérée", min: 6 },
    { cle: "elevee", label: "Élevée", min: 9 },
    { cle: "tres-elevee", label: "Très élevée", min: 12 },
  ];
  const TENDANCES = {
    hausse: "↗ en hausse",
    stable: "→ stable",
    baisse: "↘ en baisse",
  };
  eleventyConfig.addFilter("vuln", (d = {}) => {
    const score = d.exposition + d.fragilite + (6 - d.capacite);
    const niveau = [...NIVEAUX_VULN].reverse().find((n) => score >= n.min) || NIVEAUX_VULN[0];
    return { score, cle: niveau.cle, label: niveau.label, tendance: TENDANCES[d.tendance] || d.tendance };
  });
  eleventyConfig.addFilter("parScoreVuln", (arr = []) => {
    const sc = (d) => d.exposition + d.fragilite + (6 - d.capacite);
    return [...arr].sort((a, b) => sc(b) - sc(a) || a.titre.localeCompare(b.titre, "fr"));
  });
  eleventyConfig.addGlobalData("niveauxVuln", NIVEAUX_VULN);

  eleventyConfig.addGlobalData("probaEchelle", PROBA);
  eleventyConfig.addGlobalData("confianceEchelle", CONFIANCE);

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
