// 1007 — carte Leaflet des lieux (données : src/_data/lieux.json).
(() => {
  const el = document.getElementById("carte");
  if (!el || !window.L) return;
  const base = document.body.dataset.base || "/";
  const lieux = JSON.parse(document.getElementById("lieux-data").textContent);
  const couleurs = { institution: "#1f4e79", affaire: "#a3201b", justice: "#9a6700", vigilance: "#5b3f8c" };
  const carte = L.map(el, { scrollWheelZoom: false }).setView([50.85, 4.38], 12);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">contributeurs OpenStreetMap</a>',
  }).addTo(carte);
  const lien = (u) => base.replace(/\/$/, "") + u;
  const couches = {};
  lieux.forEach((l) => {
    const m = L.circleMarker([l.lat, l.lng], {
      radius: l.precision === "commune" ? 11 : 8, color: "#fff", weight: 2,
      fillColor: couleurs[l.categorie], fillOpacity: 0.9,
    }).bindPopup(
      `<strong>${l.nom}</strong><br><small>Précision : ${l.precision}</small><p>${l.texte}</p>` +
      l.liens.map(([t, u]) => `<a href="${lien(u)}">${t}</a>`).join("<br>")
    );
    (couches[l.categorie] ||= L.layerGroup().addTo(carte)).addLayer(m);
  });
  const groupe = L.featureGroup(Object.values(couches));
  document.querySelectorAll("[data-filtre]").forEach((cb) =>
    cb.addEventListener("change", () => {
      const c = couches[cb.dataset.filtre];
      if (c) cb.checked ? c.addTo(carte) : carte.removeLayer(c);
    })
  );
  // Bouton « tout voir » : inclut Anvers et Mons.
  const tout = L.control({ position: "topright" });
  tout.onAdd = () => {
    const b = L.DomUtil.create("button", "");
    b.textContent = "Vue Belgique";
    b.style.cssText = "padding:4px 8px;cursor:pointer";
    b.onclick = () => carte.fitBounds(groupe.getBounds(), { padding: [30, 30] });
    return b;
  };
  tout.addTo(carte);
})();
