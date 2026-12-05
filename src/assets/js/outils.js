// 1007 — outils pédagogiques interactifs (calibration, cotation, ACH).
(() => {
  /* ---------- 1. Calibration des probabilités estimatives ---------- */
  const ECHELLE = [
    ["Presque impossible", 1, 5], ["Très improbable", 5, 20], ["Improbable", 20, 45],
    ["Chances à peu près égales", 45, 55], ["Probable", 55, 80], ["Très probable", 80, 95], ["Presque certain", 95, 99],
  ];
  // Ordre mélangé pour éviter de suggérer la réponse.
  const ORDRE = [4, 1, 6, 3, 0, 5, 2];
  const zone = document.getElementById("calib-zone");
  if (zone) {
    ORDRE.forEach((i) => {
      const [mot] = ECHELLE[i];
      const id = `calib-${i}`;
      zone.insertAdjacentHTML("beforeend",
        `<label for="${id}">« ${mot} » : <output id="${id}-v">50</output> %<input type="range" id="${id}" min="0" max="100" value="50" data-i="${i}"></label>`);
    });
    zone.addEventListener("input", (e) => {
      if (e.target.type === "range") document.getElementById(`${e.target.id}-v`).textContent = e.target.value;
    });
    document.getElementById("calib-go").addEventListener("click", () => {
      let ok = 0, ecart = 0;
      const lignes = [...zone.querySelectorAll("input")].map((el) => {
        const [mot, min, max] = ECHELLE[el.dataset.i];
        const v = Number(el.value);
        const dedans = v >= min && v <= max;
        if (dedans) ok++;
        ecart += dedans ? 0 : Math.min(Math.abs(v - min), Math.abs(v - max));
        return `${dedans ? "✓" : "✗"} ${mot} : vous ${v} % — échelle ${min}–${max} %`;
      });
      const res = document.getElementById("calib-res");
      res.hidden = false;
      res.innerHTML = lignes.join("<br>") +
        `<br><br><strong>${ok}/7 dans la fourchette</strong>, écart moyen hors fourchette : ${Math.round(ecart / 7)} points.` +
        (ok < 5 ? "<br>Ne vous inquiétez pas : c'est exactement pour cela que les services ont normalisé ce vocabulaire." : "");
    });
  }

  /* ---------- 2. Cotation code de l'Amirauté ---------- */
  const CAS = [
    { t: "Un rapport public annuel de la Sûreté de l'État affirme que des services étrangers recrutent des exécutants via Telegram.", src: "A", info: "2",
      e: "Source officielle primaire (A). L'information est plausible et cohérente avec d'autres pays européens, mais le rapport ne détaille pas de cas : 2 plutôt que 1." },
    { t: "Trois grands journaux européens publient conjointement des messages fuités montrant un ex-élu recevant des instructions d'un officier étranger. La source de la fuite est décrite comme « une source de sécurité occidentale ».", src: "B", info: "2",
      e: "Médias reconnus ayant travaillé ensemble (B). Information documentée par des pièces, mais l'origine de la fuite est intéressée et non vérifiable : 2." },
    { t: "Un compte anonyme sur un réseau social affirme qu'un commissaire européen est « un agent bien connu ».", src: "F", info: "5",
      e: "Source impossible à évaluer (F). Affirmation non étayée et contraire aux informations disponibles : 5 (improbable), voire 6 si l'on n'a aucun élément." },
    { t: "Une entreprise mise en cause publie un communiqué assurant que ses transferts de données aux autorités étrangères étaient strictement encadrés.", src: "D", info: "3",
      e: "Partie intéressée (D dans notre grille OSINT). L'information est peut-être vraie mais n'est pas recoupée : 3." },
  ];
  const sel = document.getElementById("cot-cas");
  if (sel) {
    CAS.forEach((c, i) => sel.insertAdjacentHTML("beforeend", `<option value="${i}">Cas ${i + 1}</option>`));
    const montrer = () => {
      document.getElementById("cot-texte").textContent = CAS[sel.value].t;
      document.getElementById("cot-res").hidden = true;
    };
    sel.addEventListener("change", montrer);
    montrer();
    document.getElementById("cot-go").addEventListener("click", () => {
      const c = CAS[sel.value];
      const vous = (document.getElementById("cot-src").value || "?") + (document.getElementById("cot-info").value || "?");
      const res = document.getElementById("cot-res");
      res.hidden = false;
      res.innerHTML = `Votre cotation : <strong>${vous}</strong> — cotation proposée : <strong>${c.src}${c.info}</strong><br>${c.e}<br><small>Il n'y a pas de cotation « exacte » : l'important est de pouvoir justifier la sienne.</small>`;
    });
  }

  /* ---------- 3. Matrice ACH (cas fictif) ---------- */
  const H = [
    ["H1", "Cabinet de veille légitime"],
    ["H2", "Lobbying pour un client industriel"],
    ["H3", "Façade d'un service étranger (collecte)"],
    ["H4", "Opération d'influence (amendement)"],
    ["H5", "Test ou piège journalistique"],
  ];
  // Proposition de corrigé : C / I / N pour H1..H5
  const E = [
    ["Contact initié en ligne, de façon ciblée", "NNCCC"],
    ["Rémunération mensuelle régulière pour des notes", "CCCCI"],
    ["Cabinet sans présence vérifiable, domicilié hors UE", "ICCCN"],
    ["Insistance sur la discrétion", "ICCCC"],
    ["Interlocuteur très bien informé du dossier", "CCCCC"],
    ["Proposition d'un amendement « prêt à déposer »", "ICNCI"],
    ["Absence d'inscription au registre de transparence de l'UE", "IICCN"],
  ];
  const table = document.getElementById("ach-table");
  if (table) {
    const opts = ["", "C", "I", "N"].map((v) => `<option>${v}</option>`).join("");
    table.innerHTML =
      `<thead><tr><th>Élément</th>${H.map(([k, l]) => `<th title="${l}">${k}<br><small>${l}</small></th>`).join("")}</tr></thead>` +
      `<tbody>${E.map(([e], i) => `<tr><td>${e}</td>${H.map((_, j) => `<td><select data-e="${i}" data-h="${j}" aria-label="${e} / ${H[j][1]}">${opts}</select></td>`).join("")}</tr>`).join("")}</tbody>` +
      `<tfoot><tr><td>Incohérences</td>${H.map((_, j) => `<td id="ach-tot-${j}">0</td>`).join("")}</tr></tfoot>`;
    const recompter = () => {
      const tot = H.map((_, j) => [...table.querySelectorAll(`select[data-h="${j}"]`)].filter((s) => s.value === "I").length);
      const rempli = [...table.querySelectorAll("select")].some((s) => s.value);
      const min = Math.min(...tot);
      tot.forEach((t, j) => {
        const td = document.getElementById(`ach-tot-${j}`);
        td.textContent = t;
        td.classList.toggle("meilleur", rempli && t === min);
      });
    };
    table.addEventListener("change", recompter);
    document.getElementById("ach-corrige").addEventListener("click", () => {
      let accord = 0, total = 0;
      table.querySelectorAll("select").forEach((s) => {
        const attendu = E[s.dataset.e][1][s.dataset.h];
        if (s.value) { total++; if (s.value === attendu) accord++; }
      });
      const tot = H.map((_, j) => E.filter(([, c]) => c[j] === "I").length);
      const res = document.getElementById("ach-res");
      res.hidden = false;
      res.innerHTML =
        `Incohérences selon le corrigé : ${H.map(([k], j) => `${k} = ${tot[j]}`).join(" · ")}<br>` +
        (total ? `Accord avec le corrigé : ${accord}/${total} cases remplies.<br>` : "") +
        `<br><strong>Lecture :</strong> H3 (façade de renseignement) et H4 (opération d'influence) sont les moins contredites et <em>ne s'excluent pas</em> : une même structure peut collecter et influencer. ` +
        `L'élément « interlocuteur bien informé » est cohérent avec tout : il n'est pas discriminant. ` +
        `L'élément le plus utile à vérifier ensuite : l'existence réelle du cabinet et ses clients. ` +
        `<br><small>Conduite à tenir pour Léa : ne rien accepter, documenter, signaler à l'officier de sécurité. Voir le <a href="${document.body.dataset.base || "/"}analyses/guide-vigilance/">guide de vigilance</a>.</small>`;
    });
  }
})();
