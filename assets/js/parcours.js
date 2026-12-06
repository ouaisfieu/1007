// 1007 — parcours pédagogique : quiz des modules, simulation « Mont des Arts », progression locale.
// La progression est conservée uniquement dans le stockage local du navigateur.
(() => {
  const CLE = "1007-parcours";
  const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; } };
  const ecrire = (id, score, total) => {
    try { const p = lire(); p[id] = { score, total, date: new Date().toISOString().slice(0, 10) }; localStorage.setItem(CLE, JSON.stringify(p)); } catch { /* stockage indisponible : on ignore */ }
  };

  /* ---------- Questions à choix unique (quiz et simulation) ---------- */
  const corrigerQCM = (fs) => {
    const choisi = fs.querySelector("input:checked");
    const bonne = fs.dataset.bonne;
    fs.querySelectorAll("label").forEach((l) => {
      const v = l.querySelector("input").value;
      l.classList.toggle("juste", v === bonne);
      l.classList.toggle("faux", !!choisi && choisi.value === v && v !== bonne);
    });
    fs.querySelector(".quiz__expl")?.removeAttribute("hidden");
    return choisi?.value === bonne;
  };
  const nettoyer = (racine) => {
    racine.querySelectorAll(".juste, .faux, .proche").forEach((el) => el.classList.remove("juste", "faux", "proche"));
    racine.querySelectorAll(".quiz__expl, .corrige").forEach((el) => (el.hidden = true));
  };

  /* ---------- Quiz des modules ---------- */
  document.querySelectorAll("form.quiz").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const qs = [...form.querySelectorAll(".quiz__q")];
      const ok = qs.filter(corrigerQCM).length;
      const res = form.querySelector(".quiz__score");
      res.hidden = false;
      res.textContent = `${ok}/${qs.length} bonnes réponses. ` +
        (ok === qs.length ? "Parfait : module validé." : ok >= qs.length * 0.6 ? "Module validé. Relisez les explications des questions manquées." : "Relisez le module et les explications, puis recommencez.");
      ecrire(form.dataset.quiz, ok, qs.length);
    });
    form.addEventListener("reset", () => { nettoyer(form); form.querySelector(".quiz__score").hidden = true; });
  });

  /* ---------- Page d'accueil du parcours : progression ---------- */
  const progres = lire();
  document.querySelectorAll("[data-progres]").forEach((a) => {
    const p = progres[a.dataset.progres];
    const span = a.querySelector(".progres");
    if (p && span) {
      span.hidden = false;
      span.textContent = `✓ ${p.score}/${p.total}`;
      a.classList.add("fait");
    }
  });
  document.getElementById("progres-effacer")?.addEventListener("click", () => {
    try { localStorage.removeItem(CLE); } catch { /* rien */ }
    document.querySelectorAll("[data-progres]").forEach((a) => { a.classList.remove("fait"); const s = a.querySelector(".progres"); if (s) s.hidden = true; });
  });

  /* ---------- Simulation « Mont des Arts » ---------- */
  const etapes = [...document.querySelectorAll("section[data-etape]")];
  if (!etapes.length) return;

  const LETTRES = "ABCDEF";
  const ECHELLE = ["presque-impossible", "tres-improbable", "improbable", "chances-egales", "probable", "tres-probable", "presque-certain"];
  const points = {};

  // Matrice ACH : construction des menus et décompte automatique.
  const table = document.querySelector(".ach-simu");
  const H = table ? table.dataset.hyp.split("|") : [];
  if (table) {
    const opts = ["", "C", "I", "N"].map((v) => `<option>${v}</option>`).join("");
    table.querySelectorAll("tbody tr").forEach((tr, i) => {
      const libelle = tr.cells[0].textContent;
      H.forEach((h, j) => tr.insertAdjacentHTML("beforeend", `<td><select data-h="${j}" aria-label="${libelle} / ${h}">${opts}</select></td>`));
    });
    const recompter = () => {
      const tot = H.map((_, j) => [...table.querySelectorAll(`select[data-h="${j}"]`)].filter((s) => s.value === "I").length);
      const rempli = [...table.querySelectorAll("select")].some((s) => s.value);
      const min = Math.min(...tot);
      tot.forEach((t, j) => {
        const td = table.tFoot.rows[0].cells[j + 1];
        td.textContent = t;
        td.classList.toggle("meilleur", rempli && t === min);
      });
    };
    table.addEventListener("change", recompter);
    recompter();
  }

  // Évaluation de chaque formulaire d'étape. Renvoie [points obtenus, points possibles].
  const evaluer = (form) => {
    let ok = 0, total = 0;
    form.querySelectorAll(".quiz__q").forEach((fs) => { total++; if (corrigerQCM(fs)) ok++; });
    form.querySelectorAll(".cot").forEach((c) => {
      total++;
      const [l, n] = c.dataset.attendu;
      const s = c.querySelector(".cot__src").value, i = c.querySelector(".cot__info").value;
      const proche = s && i && Math.abs(LETTRES.indexOf(s) - LETTRES.indexOf(l)) <= 1 && Math.abs(Number(i) - Number(n)) <= 1;
      c.classList.add(proche ? "proche" : "faux");
      if (proche) ok++;
      c.querySelector(".corrige").hidden = false;
    });
    form.querySelectorAll(".coches").forEach((fs) => {
      total++;
      const attendu = fs.dataset.attendu;
      const cases = [...fs.querySelectorAll("input")];
      cases.forEach((cb, k) => cb.closest("label").classList.add(attendu[k] === "1" ? "juste" : "faux-si-coche"));
      if (cases.every((cb, k) => cb.checked === (attendu[k] === "1"))) ok++;
    });
    form.querySelectorAll(".verifs").forEach((fs) => {
      total++;
      const choix = [...fs.querySelectorAll("input:checked")].map((cb) => cb.value);
      const section = fs.closest("section");
      section.querySelectorAll(".verifs__res .corrige").forEach((d) => {
        d.hidden = false;
        d.classList.toggle("tardif", !choix.includes(d.dataset.v));
      });
      if (choix.includes("V1")) ok++;
    });
    if (table && form.contains(table)) {
      total++;
      let accord = 0, remplis = 0;
      table.querySelectorAll("tbody tr").forEach((tr) => {
        tr.querySelectorAll("select").forEach((s) => {
          if (!s.value) return;
          remplis++;
          if (s.value === tr.dataset.corrige[s.dataset.h]) accord++;
        });
      });
      const cible = form.closest("section").querySelector(".ach-accord");
      if (cible) cible.textContent = remplis ? `Votre accord avec le corrigé : ${accord}/${remplis} cases remplies.` : "";
      if (remplis && accord / remplis >= 0.6) ok++;
    }
    form.querySelectorAll(".jug").forEach((j) => {
      total++;
      const p = j.querySelector(".jug__proba").value, c = j.querySelector(".jug__conf").value;
      const a = j.dataset.attendu;
      const proche = a === "aucun" ? p === "aucun" : p && p !== "aucun" && Math.abs(ECHELLE.indexOf(p) - ECHELLE.indexOf(a)) <= 1;
      j.classList.add(proche ? "proche" : "faux");
      if (proche) ok++;
      j.querySelector(".corrige").hidden = false;
    });
    return [ok, total];
  };

  // Déverrouillage progressif : une étape s'ouvre quand tous les formulaires de la précédente sont validés.
  const verrouiller = (i) => etapes.slice(i).forEach((s) => s.classList.add("verrouille"));
  const ouvrir = (i) => { if (etapes[i]) etapes[i].classList.remove("verrouille"); };
  verrouiller(1);

  const afficherScore = () => {
    const vals = Object.values(points);
    const ok = vals.reduce((n, [a]) => n + a, 0), total = vals.reduce((n, [, b]) => n + b, 0);
    const res = document.querySelector(".simu__score");
    res.hidden = false;
    res.textContent = `Votre résultat : ${ok}/${total} points proches du corrigé. ` +
      (ok >= total * 0.75 ? "Excellent travail d'analyste." : ok >= total / 2 ? "Bonne base : relisez les corrigés des étapes où vous vous êtes écarté." : "Reprenez les modules indiqués dans les rappels, puis recommencez.");
    ecrire("simulation", ok, total);
  };

  etapes.forEach((section, i) => {
    const forms = [...section.querySelectorAll("form.etape__form")];
    forms.forEach((form, k) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        points[`${i}-${k}`] = evaluer(form);
        form.querySelectorAll("button[type=submit], input, select").forEach((el) => (el.disabled = true));
        const suivant = form.nextElementSibling;
        if (suivant?.classList.contains("corrige")) suivant.hidden = false;
        section.querySelectorAll(":scope > .corrige").forEach((d) => {
          if (forms.every((f) => f.querySelector("button[type=submit]").disabled)) d.hidden = false;
        });
        if (forms.every((f) => f.querySelector("button[type=submit]").disabled)) {
          ouvrir(i + 1);
          if (etapes[i + 1]?.id === "debrief") afficherScore();
          etapes[i + 1]?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
    // Les cases de vérification sont limitées à deux.
    section.querySelectorAll(".verifs").forEach((fs) => {
      fs.addEventListener("change", () => {
        const max = Number(fs.dataset.max);
        const n = fs.querySelectorAll("input:checked").length;
        fs.querySelectorAll("input:not(:checked)").forEach((cb) => (cb.disabled = n >= max));
      });
    });
  });

  document.querySelector(".simu__reset")?.addEventListener("click", () => {
    document.querySelectorAll("form.etape__form").forEach((f) => {
      f.reset();
      f.querySelectorAll("button, input, select").forEach((el) => (el.disabled = false));
    });
    nettoyer(document);
    document.querySelectorAll(".faux-si-coche, .tardif").forEach((el) => el.classList.remove("faux-si-coche", "tardif"));
    document.querySelector(".simu__score").hidden = true;
    if (table) table.dispatchEvent(new Event("change"));
    Object.keys(points).forEach((k) => delete points[k]);
    verrouiller(1);
    etapes[0].scrollIntoView({ behavior: "smooth" });
  });
})();
