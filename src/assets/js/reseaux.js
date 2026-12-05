// 1007 — graphe des réseaux : filtres, recherche, sélection, détail sourcé, zoom.
// Le graphe est rendu au build (SVG statique) ; ce script ne fait que l'animer.
// Données : <script id="reseau-data"> (voir lib/reseaux.js). Les textes sont insérés
// avec textContent, jamais en HTML.
(() => {
  const racine = document.getElementById("reseau");
  const dataEl = document.getElementById("reseau-data");
  if (!racine || !dataEl) return;
  const R = JSON.parse(dataEl.textContent);
  const base = (document.body.dataset.base || "/").replace(/\/$/, "");
  const url = (u) => (u && u.startsWith("/") ? base + u : u);

  const svg = racine.querySelector(".reseau__svg");
  const cadre = racine.querySelector(".reseau__cadre");
  const panneau = racine.querySelector(".reseau__panneau");
  const bulle = racine.querySelector(".reseau__bulle");
  const $ = (sel) => racine.querySelector(sel);
  racine.classList.add("reseau--actif");
  $(".reseau__controles").hidden = false;
  if (window.matchMedia("(max-width: 759px)").matches) $(".reseau__controles").open = false;
  $(".reseau__zoom").hidden = false;

  // ---- Index ---------------------------------------------------------------
  const noeuds = new Map(R.noeuds.map((n) => [n.id, n]));
  const elNoeud = new Map([...svg.querySelectorAll(".noeud")].map((g) => [g.dataset.id, g]));
  const elLien = [...svg.querySelectorAll(".lien")];
  const parNoeud = new Map(R.noeuds.map((n) => [n.id, []]));
  R.liens.forEach((l, i) => { parNoeud.get(l.de).push(i); parNoeud.get(l.vers).push(i); });
  const services = new Map(); // État -> services qui en relèvent
  R.liens.forEach((l) => {
    if (l.relation === "tutelle" && noeuds.get(l.vers).type === "etat") (services.get(l.vers) || services.set(l.vers, []).get(l.vers)).push(l.de);
  });
  const institutionnels = new Set(R.noeuds.filter((n) => n.type !== "affaire" && parNoeud.get(n.id).every((i) => R.liens[i].famille === "structure")).map((n) => n.id));
  const parLabel = new Map(R.noeuds.map((n) => [n.label.toLowerCase(), n.id]));

  for (const [id, g] of elNoeud) {
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
  }

  // ---- État des filtres ----------------------------------------------------------
  const etat = {
    types: new Set(Object.keys(R.types)),
    familles: new Set(Object.keys(R.familles)),
    presumes: true,
    annee: Number($("#reseau-annee").max),
    selection: null, // id de nœud
    lien: null, // index de lien mis en avant
  };
  const visibles = { noeuds: new Set(), liens: new Set() };

  function calculer() {
    const affaireVisible = (n) => etat.types.has("affaire") && n.annee <= etat.annee;
    const lienAdmis = (l) => etat.familles.has(l.famille) && (etat.presumes || l.certitude === "etabli")
      && etat.types.has(noeuds.get(l.de).type) && etat.types.has(noeuds.get(l.vers).type);
    visibles.noeuds.clear(); visibles.liens.clear();
    // 1. Liens vers des affaires visibles ; leurs acteurs deviennent visibles.
    R.liens.forEach((l, i) => {
      if (l.famille === "structure" || !lienAdmis(l) || !affaireVisible(noeuds.get(l.vers))) return;
      visibles.liens.add(i); visibles.noeuds.add(l.de); visibles.noeuds.add(l.vers);
    });
    // 2. Liens institutionnels : affichés si l'un des deux acteurs est déjà présent.
    const actifs = new Set(visibles.noeuds);
    R.liens.forEach((l, i) => {
      if (l.famille !== "structure" || !lienAdmis(l)) return;
      if (!actifs.has(l.de) && !actifs.has(l.vers)) {
        // Sans aucune affaire affichée (filtre « Affaires » décoché), on montre la structure seule.
        if (etat.types.has("affaire")) return;
      }
      visibles.liens.add(i); visibles.noeuds.add(l.de); visibles.noeuds.add(l.vers);
    });
    // 3. Acteurs purement institutionnels (Comité R, OCAM) : rattachés à ce qui est affiché.
    R.liens.forEach((l, i) => {
      if (l.famille !== "structure" || !lienAdmis(l) || visibles.liens.has(i)) return;
      const [a, b] = [l.de, l.vers];
      if ((visibles.noeuds.has(a) && institutionnels.has(b)) || (visibles.noeuds.has(b) && institutionnels.has(a)) || (visibles.noeuds.has(a) && visibles.noeuds.has(b))) {
        visibles.liens.add(i); visibles.noeuds.add(a); visibles.noeuds.add(b);
      }
    });
  }

  // Voisinage mis en avant : le nœud, ses liens visibles et, pour un État, ses services.
  function voisinage(id) {
    const ids = new Set([id]);
    const liens = new Set();
    const ajouterDe = (x) => parNoeud.get(x).forEach((i) => {
      if (!visibles.liens.has(i)) return;
      liens.add(i); ids.add(R.liens[i].de); ids.add(R.liens[i].vers);
    });
    ajouterDe(id);
    for (const s of services.get(id) || []) if (visibles.noeuds.has(s)) ajouterDe(s);
    return { ids, liens };
  }

  function appliquer() {
    calculer();
    if (etat.selection && !visibles.noeuds.has(etat.selection)) etat.selection = null;
    const focus = etat.selection ? voisinage(etat.selection) : null;
    racine.classList.toggle("reseau--focus", !!focus);
    for (const [id, g] of elNoeud) {
      g.classList.toggle("est-cache", !visibles.noeuds.has(id));
      g.classList.toggle("est-proche", !!focus && focus.ids.has(id));
      g.classList.toggle("est-selection", id === etat.selection);
      g.setAttribute("aria-pressed", String(id === etat.selection));
    }
    elLien.forEach((g, i) => {
      g.classList.toggle("est-cache", !visibles.liens.has(i));
      g.classList.toggle("est-proche", !!focus && focus.liens.has(i));
    });
    const nA = [...visibles.noeuds].filter((id) => noeuds.get(id).type === "affaire").length;
    const nL = visibles.liens.size;
    $("#reseau-compte").textContent = `${nA} affaire${nA > 1 ? "s" : ""}, ${visibles.noeuds.size - nA} acteurs, ${nL} lien${nL > 1 ? "s" : ""} affichés`;
  }

  // ---- Construction du panneau (DOM, textContent) ---------------------------------
  const el = (tag, cls, texte) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texte != null) e.textContent = texte;
    return e;
  };
  const badge = (cls, texte, titre) => { const b = el("span", `badge ${cls}`, texte); if (titre) b.title = titre; return b; };
  const badgesLien = (l) => [
    badge(`badge--certitude-${l.certitude}`, R.certitudes[l.certitude].label, R.certitudes[l.certitude].desc),
    badge(`badge--statut-${l.statut}`, R.statuts[l.statut]),
  ];
  const listeSources = (sources, prefixe = "Sources : ") => {
    const p = el("span", "panneau__sources", prefixe);
    sources.forEach((s, k) => {
      if (k) p.append(" · ");
      const a = el("a", null, s.court + (s.precision ? `, ${s.precision}` : ""));
      a.href = s.url; a.rel = "noopener external";
      p.append(a, " ", badge(`badge--fiab-${s.fiabilite}`, s.fiabilite, "Fiabilité de la source"));
    });
    return p;
  };
  const boutonNoeud = (id) => {
    const b = el("button", "panneau__lien-nom", noeuds.get(id).label);
    b.type = "button";
    b.addEventListener("click", () => selectionner(id, { recentrer: true }));
    return b;
  };
  const enteteFermer = () => {
    const b = el("button", "panneau__fermer", "Fermer ✕");
    b.type = "button";
    b.addEventListener("click", () => selectionner(null));
    return b;
  };
  const alertePresomption = () => el("p", "panneau__alerte",
    "Liens présumés (tirets) : rien n'est jugé. Les personnes et entités concernées sont présumées innocentes.");

  function itemLien(l, autreId) {
    const li = el("li");
    const tete = el("div");
    tete.append(boutonNoeud(autreId), " · ", el("span", null, R.relations[l.relation].label), " ");
    badgesLien(l).forEach((b) => tete.append(b, " "));
    li.append(tete, el("span", null, l.texte));
    if (l.position) {
      const pos = el("span", "panneau__position", `Position : ${l.position.texte}`);
      li.append(pos);
    }
    li.append(listeSources([...l.sources, ...(l.position ? l.position.sources.filter((s) => !l.sources.some((t) => t.url === s.url)) : [])]));
    li.addEventListener("mouseenter", () => survolerLien(R.liens.indexOf(l), true));
    li.addEventListener("mouseleave", () => survolerLien(R.liens.indexOf(l), false));
    return li;
  }

  function panneauNoeud(id) {
    const n = noeuds.get(id);
    panneau.replaceChildren(enteteFermer(), el("p", "reseau__panneau-titre", R.types[n.type].label));
    panneau.append(el("h3", null, n.label));
    if (n.titre && n.titre !== n.label) panneau.append(el("p", null, n.titre));
    if (n.type === "affaire") {
      const meta = el("p");
      if (n.periode) meta.append(n.periode, " · ");
      meta.append(badge(`badge--statut-${n.statut}`, R.statuts[n.statut]));
      panneau.append(meta);
    }
    if (n.description) panneau.append(el("p", null, n.description));
    if (n.url) {
      const a = el("a", null, n.type === "affaire" ? "Lire le dossier →" : "Lire la fiche →");
      if (n.type === "affaire" && !/^\/dossiers\//.test(n.url)) a.textContent = "Lire la page qui en parle →";
      a.href = url(n.url);
      const p = el("p"); p.append(a); panneau.append(p);
    }
    const svc = (services.get(id) || []).filter((s) => visibles.noeuds.has(s));
    if (svc.length) {
      const p = el("p", null, "Services rattachés, inclus dans la mise en avant : ");
      svc.forEach((s, k) => { if (k) p.append(", "); p.append(boutonNoeud(s)); });
      panneau.append(p);
    }
    const liens = parNoeud.get(id).filter((i) => visibles.liens.has(i)).map((i) => R.liens[i]);
    const caches = parNoeud.get(id).length - liens.length;
    if (liens.some((l) => l.certitude === "presume" && l.famille === "cause")) panneau.append(alertePresomption());
    for (const [fam, libelle] of Object.entries(R.familles)) {
      const groupe = liens.filter((l) => l.famille === fam);
      if (!groupe.length) continue;
      panneau.append(el("h4", null, `${libelle} (${groupe.length})`));
      const ul = el("ul");
      groupe.forEach((l) => ul.append(itemLien(l, l.de === id ? l.vers : l.de)));
      panneau.append(ul);
    }
    if (caches) panneau.append(el("p", "panneau__sources", `${caches} autre${caches > 1 ? "s" : ""} lien${caches > 1 ? "s" : ""} masqué${caches > 1 ? "s" : ""} par les filtres.`));
  }

  function panneauLien(i) {
    const l = R.liens[i];
    panneau.replaceChildren(enteteFermer(), el("p", "reseau__panneau-titre", R.familles[l.famille]));
    const h = el("h3");
    h.append(boutonNoeud(l.de), " → ", boutonNoeud(l.vers));
    panneau.append(h, el("p", null, R.relations[l.relation].label));
    const b = el("p"); badgesLien(l).forEach((x) => b.append(x, " ")); panneau.append(b);
    if (l.certitude === "presume" && l.famille === "cause") panneau.append(alertePresomption());
    panneau.append(el("p", null, l.texte));
    if (l.position) panneau.append(el("p", "panneau__position", `Position : ${l.position.texte}`));
    panneau.append(listeSources([...l.sources, ...(l.position ? l.position.sources.filter((s) => !l.sources.some((t) => t.url === s.url)) : [])]));
  }

  // ---- Sélection ---------------------------------------------------------------
  function selectionner(id, { recentrer = false, annoncer = true } = {}) {
    etat.lien = null;
    if (id && !visibles.noeuds.has(id)) {
      // Le nœud est masqué par les filtres : on les relâche pour le montrer.
      reinitialiserFiltres(false);
    }
    etat.selection = id;
    appliquer();
    if (id) {
      panneauNoeud(id);
      panneau.hidden = false;
      panneau.scrollTop = 0;
      if (recentrer) rendreVisible(id);
      if (getComputedStyle(panneau).position !== "absolute" && recentrer !== "non") panneau.scrollIntoView({ behavior: "smooth", block: "nearest" });
      history.replaceState(null, "", `#${id}`);
    } else {
      panneau.hidden = true;
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    }
    if (annoncer && id) panneau.setAttribute("aria-label", `Détail : ${noeuds.get(id).label}`);
  }

  function afficherLien(i) {
    etat.selection = null;
    appliquer();
    etat.lien = i;
    racine.classList.add("reseau--focus");
    const l = R.liens[i];
    for (const [id, g] of elNoeud) g.classList.toggle("est-proche", id === l.de || id === l.vers);
    elLien.forEach((g, k) => g.classList.toggle("est-proche", k === i));
    panneauLien(i);
    panneau.hidden = false;
    panneau.scrollTop = 0;
  }

  // ---- Bulle de survol ------------------------------------------------------------
  function placerBulle(evt) {
    const r = cadre.getBoundingClientRect();
    const x = Math.min(evt.clientX - r.left + 14, r.width - bulle.offsetWidth - 8);
    const y = evt.clientY - r.top + 14 + bulle.offsetHeight > r.height ? evt.clientY - r.top - bulle.offsetHeight - 10 : evt.clientY - r.top + 14;
    bulle.style.left = `${Math.max(4, x)}px`;
    bulle.style.top = `${Math.max(4, y)}px`;
  }
  function bulleLien(i, evt) {
    const l = R.liens[i];
    const tete = el("div", "bulle__tete", `${noeuds.get(l.de).label} → ${noeuds.get(l.vers).label}`);
    const rel = el("div", null, `${R.relations[l.relation].label} · `);
    rel.append(badge(`badge--certitude-${l.certitude}`, R.certitudes[l.certitude].label));
    const texte = el("p", null, l.texte.length > 220 ? `${l.texte.slice(0, 217)}…` : l.texte);
    const pied = el("p", "panneau__sources", `${l.sources.length} source${l.sources.length > 1 ? "s" : ""} · cliquer pour le détail`);
    bulle.replaceChildren(tete, rel, texte, pied);
    bulle.hidden = false;
    placerBulle(evt);
  }
  function bulleNoeud(id, evt) {
    const n = noeuds.get(id);
    const nb = parNoeud.get(id).filter((i) => visibles.liens.has(i)).length;
    bulle.replaceChildren(el("div", "bulle__tete", n.label), el("div", null, `${R.types[n.type].label} · ${nb} lien${nb > 1 ? "s" : ""} affiché${nb > 1 ? "s" : ""}`));
    if (n.type === "affaire" && n.periode) bulle.append(el("p", null, n.periode));
    bulle.hidden = false;
    placerBulle(evt);
  }
  const cacherBulle = () => { bulle.hidden = true; };
  function survolerLien(i, oui) { elLien[i]?.classList.toggle("est-survole", oui); }

  elLien.forEach((g, i) => {
    g.addEventListener("pointerenter", (e) => { survolerLien(i, true); bulleLien(i, e); });
    g.addEventListener("pointermove", placerBulle);
    g.addEventListener("pointerleave", () => { survolerLien(i, false); cacherBulle(); });
    g.addEventListener("click", (e) => { if (!glisse) { e.stopPropagation(); afficherLien(i); } });
  });
  for (const [id, g] of elNoeud) {
    g.addEventListener("pointerenter", (e) => { g.classList.add("est-survole"); bulleNoeud(id, e); });
    g.addEventListener("pointermove", placerBulle);
    g.addEventListener("pointerleave", () => { g.classList.remove("est-survole"); cacherBulle(); });
    g.addEventListener("click", (e) => { if (!glisse) { e.stopPropagation(); selectionner(etat.selection === id ? null : id); } });
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectionner(etat.selection === id ? null : id); }
    });
    g.addEventListener("focus", () => {
      const r = g.getBoundingClientRect();
      bulleNoeud(id, { clientX: r.left + r.width / 2, clientY: r.bottom });
    });
    g.addEventListener("blur", cacherBulle);
  }

  // ---- Zoom et déplacement (viewBox) ---------------------------------------------
  // Sur grand écran, le SVG garde les proportions du graphe ; sur petit écran, il a une
  // hauteur fixe (CSS) et l'on part d'une vue rapprochée, que l'on déplace au doigt.
  const [, , W, H] = svg.getAttribute("viewBox").split(" ").map(Number);
  const proportion = () => { const r = svg.getBoundingClientRect(); return r.height / r.width || H / W; };
  const ensemble = () => {
    const a = proportion();
    const w = Math.max(W, H / a), h = w * a;
    return { x: (W - w) / 2, y: (H - h) / 2, w, h };
  };
  let vue = ensemble();
  const poserVue = () => {
    svg.setAttribute("viewBox", `${vue.x} ${vue.y} ${vue.w} ${vue.h}`);
    racine.classList.toggle("reseau--zoom", vue.w < ensemble().w - 1);
  };
  const echelle = () => vue.w / svg.getBoundingClientRect().width; // unités SVG par pixel
  function zoomer(facteur, cx = vue.x + vue.w / 2, cy = vue.y + vue.h / 2) {
    const tout = ensemble();
    const w = Math.min(tout.w, Math.max(W / 10, vue.w / facteur));
    const k = w / vue.w;
    vue = { x: cx - (cx - vue.x) * k, y: cy - (cy - vue.y) * k, w, h: w * proportion() };
    borner(); poserVue();
  }
  function borner() {
    vue.x = Math.min(Math.max(vue.x, -vue.w * 0.4), W - vue.w * 0.6);
    vue.y = Math.min(Math.max(vue.y, -vue.h * 0.4), H - vue.h * 0.6);
  }
  const vueInitiale = () => {
    vue = ensemble();
    const largeur = svg.getBoundingClientRect().width;
    if (largeur && largeur < 700) {
      // Petit écran : environ 0,85 px par unité, soit des libellés d'une dizaine de pixels.
      const w = largeur / 0.85;
      vue = { x: W / 2 - w / 2, y: H / 2 - (w * proportion()) / 2, w, h: w * proportion() };
    }
    poserVue();
  };
  vueInitiale();
  // Garde le nœud sélectionné hors de la zone couverte par le panneau.
  function rendreVisible(id) {
    const n = noeuds.get(id);
    const rect = svg.getBoundingClientRect();
    const couvert = panneau.hidden || getComputedStyle(panneau).position !== "absolute" ? 0 : panneau.offsetWidth + 16;
    const k = echelle();
    const px = (n.x - vue.x) / k, py = (n.y - vue.y) / k;
    const zoneW = rect.width - couvert;
    if (px > 40 && px < zoneW - 40 && py > 40 && py < rect.height - 40) return;
    vue.x = n.x - (zoneW / 2) * k;
    vue.y = n.y - (rect.height / 2) * k;
    borner(); poserVue();
  }
  racine.querySelectorAll("[data-zoom]").forEach((b) => b.addEventListener("click", () => {
    const z = Number(b.dataset.zoom);
    if (z === 0) { vue = ensemble(); poserVue(); } else zoomer(z > 0 ? 1.4 : 1 / 1.4);
  }));
  svg.addEventListener("wheel", (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const r = svg.getBoundingClientRect();
    const cx = vue.x + ((e.clientX - r.left) / r.width) * vue.w;
    const cy = vue.y + ((e.clientY - r.top) / r.height) * vue.h;
    zoomer(e.deltaY < 0 ? 1.15 : 1 / 1.15, cx, cy);
  }, { passive: false });
  let glisse = false, depart = null;
  svg.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || (e.pointerType === "touch" && !racine.classList.contains("reseau--zoom"))) return;
    depart = { x: e.clientX, y: e.clientY, vx: vue.x, vy: vue.y, id: e.pointerId };
    glisse = false;
  });
  svg.addEventListener("pointermove", (e) => {
    if (!depart || e.pointerId !== depart.id) return;
    const dx = e.clientX - depart.x, dy = e.clientY - depart.y;
    if (!glisse && Math.hypot(dx, dy) < 4) return;
    if (!glisse) { glisse = true; svg.setPointerCapture(e.pointerId); racine.classList.add("reseau--glisse"); cacherBulle(); }
    const k = echelle();
    vue.x = depart.vx - dx * k; vue.y = depart.vy - dy * k;
    borner(); poserVue();
  });
  const finGlisse = () => {
    depart = null;
    racine.classList.remove("reseau--glisse");
    setTimeout(() => { glisse = false; }, 0);
  };
  svg.addEventListener("pointerup", finGlisse);
  svg.addEventListener("pointercancel", finGlisse);
  svg.addEventListener("click", () => { if (!glisse && (etat.selection || etat.lien != null)) selectionner(null); });

  // ---- Contrôles ---------------------------------------------------------------
  racine.querySelectorAll("[data-type]").forEach((cb) => cb.addEventListener("change", () => {
    cb.checked ? etat.types.add(cb.dataset.type) : etat.types.delete(cb.dataset.type);
    rafraichir();
  }));
  racine.querySelectorAll("[data-famille]").forEach((cb) => cb.addEventListener("change", () => {
    cb.checked ? etat.familles.add(cb.dataset.famille) : etat.familles.delete(cb.dataset.famille);
    rafraichir();
  }));
  $("#reseau-presumes").addEventListener("change", (e) => { etat.presumes = e.target.checked; rafraichir(); });
  const curseur = $("#reseau-annee");
  curseur.addEventListener("input", () => {
    etat.annee = Number(curseur.value);
    $("#reseau-annee-valeur").textContent = curseur.value;
    rafraichir();
  });
  function rafraichir() {
    const avant = etat.selection;
    appliquer();
    if (etat.selection) panneauNoeud(etat.selection);
    else if (avant) selectionner(null); // le nœud sélectionné vient d'être masqué par un filtre
    else if (etat.lien != null) { if (visibles.liens.has(etat.lien)) afficherLien(etat.lien); else selectionner(null); }
  }
  function reinitialiserFiltres(redessiner = true) {
    etat.types = new Set(Object.keys(R.types));
    etat.familles = new Set(Object.keys(R.familles));
    etat.presumes = true;
    etat.annee = Number(curseur.max);
    racine.querySelectorAll("[data-type], [data-famille], #reseau-presumes").forEach((cb) => { cb.checked = true; });
    curseur.value = curseur.max;
    $("#reseau-annee-valeur").textContent = curseur.max;
    if (redessiner) appliquer();
  }
  $("#reseau-reinitialiser").addEventListener("click", () => {
    reinitialiserFiltres();
    selectionner(null);
    vueInitiale();
  });
  const recherche = $("#reseau-recherche");
  const chercher = () => {
    const v = recherche.value.trim().toLowerCase();
    if (!v) return;
    const id = parLabel.get(v) || R.noeuds.find((n) => n.label.toLowerCase().startsWith(v) || (n.titre || "").toLowerCase().includes(v))?.id;
    if (id) selectionner(id, { recentrer: true });
  };
  recherche.addEventListener("change", chercher);
  recherche.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); chercher(); } });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && (etat.selection || etat.lien != null)) selectionner(null);
  });
  racine.querySelectorAll("[data-selection]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    selectionner(a.dataset.selection, { recentrer: true });
    cadre.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }));

  // ---- Démarrage : #id dans l'URL (liens « voir dans le graphe » des fiches) -------
  appliquer();
  const depuisAncre = () => {
    const cible = decodeURIComponent(location.hash.slice(1));
    if (!noeuds.has(cible) || cible === etat.selection) return;
    selectionner(cible, { recentrer: true });
    requestAnimationFrame(() => racine.scrollIntoView({ block: "start" }));
  };
  depuisAncre();
  window.addEventListener("hashchange", depuisAncre);
  let largeurPrecedente = svg.getBoundingClientRect().width;
  window.addEventListener("resize", () => {
    const l = svg.getBoundingClientRect().width;
    if (Math.abs(l - largeurPrecedente) > 40) { largeurPrecedente = l; vueInitiale(); }
  });
})();
