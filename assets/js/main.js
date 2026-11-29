(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  /* ---------- Año ---------- */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Header al hacer scroll ---------- */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menú hamburguesa (todas las pantallas) ---------- */
  const toggle = $(".nav-toggle");
  const menu = $("#nav-menu");
  const setMenu = open => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    if (open) { const first = $("a", menu); if (first) setTimeout(() => first.focus({ preventScroll: true }), 300); }
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); toggle.focus(); }
  });

  /* ---------- Animaciones de aparición ---------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("in"));
  }

  /* ---------- Acordeón de investigación (presentación) ---------- */
  $$(".r-head").forEach(btn => btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    $$(".r-head").forEach(b => b.setAttribute("aria-expanded", "false"));
    btn.setAttribute("aria-expanded", String(!open));
  }));

  /* ---------- Puntos de idiomas ---------- */
  $$(".l-dots").forEach(el => {
    const n = +el.dataset.level;
    el.innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < n ? "on" : ""}"></i>`).join("");
    el.setAttribute("aria-label", n + "/5");
  });

  /* ---------- Niveles del English Lab (página de juegos) ---------- */
  const tabs = $$(".level-tab");
  const hasLab = tabs.length && window.EnglishLab;
  const selectLevel = (tab, updateHash) => {
    tabs.forEach(t => t.setAttribute("aria-selected", String(t === tab)));
    window.EnglishLab.renderList(tab.dataset.level);
    if (updateHash) history.replaceState(null, "", "#" + tab.dataset.level);
  };
  const levelFromHash = () => {
    const lv = (location.hash || "").replace("#", "").toUpperCase();
    return tabs.find(t => t.dataset.level === lv);
  };
  if (hasLab) {
    tabs.forEach(tab => tab.addEventListener("click", () => selectLevel(tab, true)));
    $(".levels").addEventListener("keydown", e => {
      if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
      e.preventDefault();
      const i = tabs.findIndex(t => t.getAttribute("aria-selected") === "true");
      const next = tabs[(i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : tabs.length - 1)) % tabs.length];
      selectLevel(next, true); next.focus();
    });
    window.addEventListener("hashchange", () => {
      const t = levelFromHash();
      if (t) { selectLevel(t, false); $(".levels").scrollIntoView({ behavior: "smooth", block: "start" }); }
    });
    const initial = levelFromHash();
    if (initial) tabs.forEach(t => t.setAttribute("aria-selected", String(t === initial)));
  }

  /* ---------- Idioma ES / EN ---------- */
  const nodes = $$("[data-i18n]");
  nodes.forEach(n => { n.dataset.es = n.innerHTML; });
  const setLang = lang => {
    document.documentElement.lang = lang;
    nodes.forEach(n => {
      const key = n.dataset.i18n;
      n.innerHTML = lang === "en" && window.I18N_EN[key] ? window.I18N_EN[key] : n.dataset.es;
    });
    $$(".lang-switch button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    if (hasLab) {
      const sel = tabs.find(t => t.getAttribute("aria-selected") === "true") || tabs[0];
      window.EnglishLab.renderList(sel.dataset.level);
    }
    try { localStorage.setItem("evw-lang", lang); } catch (e) { /* sin almacenamiento */ }
  };
  $$(".lang-switch button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
  let saved = null;
  try { saved = localStorage.getItem("evw-lang"); } catch (e) { /* sin almacenamiento */ }
  setLang(saved === "en" ? "en" : "es");

  /* ---------- Formulario de contacto (abre el correo del visitante) ---------- */
  const form = $("#contact-form");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    const status = $(".form-status", form);
    const en = document.documentElement.lang === "en";
    if (!form.checkValidity()) {
      status.textContent = en ? "Please fill in all the fields." : "Por favor, completa todos los campos.";
      return;
    }
    const d = new FormData(form);
    const subject = (en ? "Contact from portfolio – " : "Contacto desde el portfolio – ") + d.get("name");
    const bodyTxt = `${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}`;
    window.location.href = `mailto:elivelasco1503@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyTxt)}`;
    status.textContent = en ? "Opening your email app…" : "Abriendo tu aplicación de correo…";
  });
})();
