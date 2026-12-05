// 1007 — tableau de bord des indicateurs prospectifs : filtres par scénario et par état.
// Amélioration progressive : sans JavaScript, tous les indicateurs restent affichés.
(() => {
  const barre = document.querySelector("[data-filtres-indicateurs]");
  if (!barre) return;
  barre.hidden = false;

  const boutons = [...barre.querySelectorAll("button[data-scenario]")];
  const selectEtat = barre.querySelector("select[data-etat]");
  const compte = barre.querySelector(".filtres__compte");
  const lignes = [...document.querySelectorAll(".indicateurs tbody tr")];
  const familles = [...document.querySelectorAll(".famille-indicateurs")];
  let scenario = "";

  const appliquer = () => {
    const etat = selectEtat.value;
    let visibles = 0;
    for (const tr of lignes) {
      const scenarios = tr.dataset.scenarios.split(" ").filter(Boolean);
      // Les indicateurs sans scénario (capacité de réponse belge) valent pour tous les futurs.
      const okScenario = !scenario || !scenarios.length || scenarios.includes(scenario);
      const okEtat = !etat || tr.dataset.etat === etat;
      tr.hidden = !(okScenario && okEtat);
      if (!tr.hidden) visibles++;
    }
    for (const f of familles) f.hidden = !f.querySelector("tbody tr:not([hidden])");
    compte.textContent = `${visibles} indicateur${visibles > 1 ? "s" : ""} sur ${lignes.length}`;
  };

  for (const b of boutons) {
    b.addEventListener("click", () => {
      scenario = b.dataset.scenario;
      for (const x of boutons) x.setAttribute("aria-pressed", String(x === b));
      appliquer();
    });
  }
  selectEtat.addEventListener("change", appliquer);
  appliquer();
})();
