// 1007 — filtres de la chronologie.
(() => {
  const frise = document.getElementById("frise");
  if (!frise) return;
  const items = [...frise.children];
  const sel = document.getElementById("filtre-acteur");
  const acteurs = [...new Set(items.flatMap((li) => li.dataset.acteurs.split("|")))].sort((a, b) => a.localeCompare(b, "fr"));
  acteurs.forEach((a) => sel.insertAdjacentHTML("beforeend", `<option>${a}</option>`));
  let cat = "";
  const appliquer = () => {
    let n = 0;
    items.forEach((li) => {
      const ok = (!cat || li.dataset.cat === cat) && (!sel.value || li.dataset.acteurs.split("|").includes(sel.value));
      li.hidden = !ok;
      if (ok) n++;
    });
    document.getElementById("compte").textContent = `${n} événement${n > 1 ? "s" : ""}`;
  };
  document.querySelectorAll("[data-cat]").forEach((b) => {
    if (b.tagName !== "BUTTON") return;
    b.addEventListener("click", () => {
      cat = b.dataset.cat;
      document.querySelectorAll("button[data-cat]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      appliquer();
    });
  });
  sel.addEventListener("change", appliquer);
  document.getElementById("filtre-ordre").addEventListener("change", (e) => {
    const ordre = e.target.checked ? [...items].reverse() : items;
    ordre.forEach((li) => frise.appendChild(li));
  });
  appliquer();
})();
