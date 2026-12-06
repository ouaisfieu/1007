// 1007 — comportements communs : menu mobile et infobulles du glossaire.
(() => {
  const btn = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");
  btn?.addEventListener("click", () => {
    const ouvert = nav.classList.toggle("ouvert");
    btn.setAttribute("aria-expanded", String(ouvert));
  });

  const bulle = document.querySelector(".infobulle");
  const montrer = (el) => {
    bulle.textContent = el.dataset.def;
    bulle.hidden = false;
    const r = el.getBoundingClientRect();
    const x = Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - bulle.offsetWidth - 10);
    bulle.style.left = `${Math.max(10, x)}px`;
    bulle.style.top = `${window.scrollY + r.bottom + 6}px`;
  };
  const cacher = () => (bulle.hidden = true);
  document.querySelectorAll(".terme[data-def]").forEach((el) => {
    el.addEventListener("mouseenter", () => montrer(el));
    el.addEventListener("focus", () => montrer(el));
    el.addEventListener("mouseleave", cacher);
    el.addEventListener("blur", cacher);
  });
})();
