/* ==========================================================================
   SOMIMAM — Script principal
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. COORDONNÉES — À MODIFIER ICI UNE SEULE FOIS (utilisées sur tout le site)
   -------------------------------------------------------------------------- */
const SITE = {
  name: "SOMIMAM",
  legal: "SOMIMAM SARL AU",
  phone: "+212 6 00 00 00 00",          // ← votre numéro affiché
  phoneLink: "+212600000000",           // ← même numéro, sans espaces
  phone2: "+212 5 00 00 00 00",         // ← fixe / bureau (laisser "" pour masquer)
  whatsapp: "212600000000",             // ← numéro WhatsApp, format international sans "+"
  email: "contact@somimam.ma",          // ← e-mail qui reçoit les consultations
  address: "Adresse du siège social, Ville, Maroc", // ← adresse du siège
  hours: "Lun – Sam · 8h00 – 18h00",
  linkedin: "#",                        // ← liens réseaux sociaux ("" pour masquer)
  facebook: "#",
  instagram: "#",
  year: new Date().getFullYear(),
};

document.documentElement.classList.remove("no-js");

/* --------------------------------------------------------------------------
   2. ICÔNES (sprite SVG)
   -------------------------------------------------------------------------- */
const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pit: '<path d="M2 7h4l2 3h8l2-3h4"/><path d="M5 10.5 7 14h10l2-3.5"/><path d="M8 17h8"/><path d="M10 20h4"/>',
  tunnel: '<path d="M3 21V11a9 9 0 0 1 18 0v10"/><path d="M7 21v-9a5 5 0 0 1 10 0v9"/><path d="M3 21h18"/>',
  drill: '<path d="M12 2v4"/><rect x="8" y="6" width="8" height="5" rx="1"/><path d="M12 11v4"/><path d="m10 15 2 7 2-7"/><path d="M4 22h16"/>',
  road: '<path d="M8 3 4 21"/><path d="m16 3 4 18"/><path d="M12 4v3M12 10.5v3M12 17v3"/>',
  excavator: '<path d="M2 18h12"/><rect x="2" y="14" width="10" height="4" rx="2"/><path d="M4 14v-4h5l2 4"/><path d="m9 10 5-6 6 4-2 4"/><path d="m18 12 3 3-3 1"/>',
  truck: '<path d="M2 16V8h11v8"/><path d="M13 11h4l4 3v2h-8"/><circle cx="6" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  loader: '<path d="M3 17h11v-5H6l-3 3z"/><path d="M14 12h3l1-5 4 2-1 5-4 1"/><circle cx="6" cy="18.5" r="1.8"/><circle cx="12" cy="18.5" r="1.8"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  helmet: '<path d="M3 17h18"/><path d="M5 17v-3a7 7 0 0 1 14 0v3"/><path d="M12 7V4"/><path d="M9 8 8.5 5M15 8l.5-3"/>',
  leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14a5 5 0 0 1 5 5"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  play: '<path d="M7 4v16l13-8z" fill="currentColor"/>',
  upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  video: '<rect x="2" y="5" width="14" height="14" rx="2"/><path d="m16 10 6-3v10l-6-3"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  gauge: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 18 4-6"/>',
  doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  wrench: '<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 0-2-2z"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="m8 15 4-4 3 3 5-6"/>',
  handshake: '<path d="m2 12 4-4 4 2 4-3 4 3 4 2"/><path d="m6 14 4 4 2-1 2 1 4-4"/>',
  dust: '<path d="M3 8h10a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h7"/>',
  whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 1a4 4 0 0 1-3-3l1-1-1-2z" fill="currentColor" stroke="none"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  facebook: '<path d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .4-1.5 1.5-1.5H18V3h-3a4 4 0 0 0-4 4v2.5H8V13h3v8"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.01"/>',
  up: '<path d="m6 14 6-6 6 6"/>',
};
(function injectSprite() {
  const s = Object.entries(ICONS).map(([k, v]) =>
    `<symbol id="i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${v}</symbol>`).join("");
  document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${s}</svg>`);
})();
const ic = (n, cls = "") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
window.ic = ic;

/* Logo : fichiers dans assets/img/ (logo-icone.png = en-tête, logo-complet-clair.png = pied de page) */
const LOGO = `<img class="brand__mark" src="assets/img/logo-icone.png" alt="" width="140" height="160">`;

/* --------------------------------------------------------------------------
   3. EN-TÊTE ET PIED DE PAGE (communs à toutes les pages)
   -------------------------------------------------------------------------- */
const NAV = [
  ["index.html", "nav.home", "Accueil", "home"],
  ["societe.html", "nav.company", "La société", "company"],
  ["activites.html", "nav.activities", "Nos activités", "activities"],
  ["moyens.html", "nav.fleet", "Moyens matériels", "fleet"],
  ["realisations.html", "nav.projects", "Réalisations", "projects"],
  ["contact.html", "nav.contact", "Contact", "contact"],
];

function renderHeader() {
  const page = document.body.dataset.page;
  const el = document.getElementById("site-header");
  if (!el) return;
  el.className = "site-header";
  el.innerHTML = `
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="SOMIMAM">
      ${LOGO}
      <span><span class="brand__name">SOMIMAM</span><span class="brand__tag" data-i18n="brand.tag">Mines · Carrières · Travaux</span></span>
    </a>
    <nav class="nav" id="main-nav" aria-label="Navigation principale">
      <ul>${NAV.map(([h, k, t, id]) => `<li><a href="${h}" data-i18n="${k}" ${id === page ? 'aria-current="page"' : ""}>${t}</a></li>`).join("")}</ul>
      <div class="nav__mobile-extra">
        <a class="btn" href="contact.html#consultation"><span data-i18n="cta.consult">Envoyer une consultation</span>${ic("arrow", "arrow")}</a>
        <a class="contact-mini" href="tel:${SITE.phoneLink}" dir="ltr">${SITE.phone}</a>
        <a class="contact-mini" href="mailto:${SITE.email}">${SITE.email}</a>
      </div>
    </nav>
    <div class="header-tools">
      <div class="lang-switch" role="group" aria-label="Langue / Language / اللغة">
        <button type="button" data-lang="fr" aria-pressed="false">FR</button>
        <button type="button" data-lang="en" aria-pressed="false">EN</button>
        <button type="button" data-lang="ar" aria-pressed="false">ع</button>
      </div>
      <a class="btn btn--sm header-cta" href="contact.html#consultation"><span data-i18n="cta.consultShort">Consultation</span>${ic("arrow", "arrow")}</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Menu"><span></span></button>
    </div>
  </div>`;
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  el.className = "site-footer";
  const social = [["linkedin", SITE.linkedin], ["facebook", SITE.facebook], ["instagram", SITE.instagram]]
    .filter(([, u]) => u).map(([n, u]) => `<a href="${u}" aria-label="${n}" target="_blank" rel="noopener">${ic(n)}</a>`).join("");
  el.innerHTML = `
  <div class="wrap">
    <div class="footer-top">
      <div>
        <a class="brand brand--footer" href="index.html"><img src="assets/img/logo-complet-clair.png" alt="SOMIMAM" width="480" height="439"></a>
        <p data-i18n="footer.about">Exploitation minière à ciel ouvert et souterraine, travaux en carrière, recherche minière, sondages et pistes d’accès partout au Maroc.</p>
        <div class="socials">${social}</div>
      </div>
      <div>
        <h4 data-i18n="footer.nav">Navigation</h4>
        <ul>${NAV.map(([h, k, t]) => `<li><a href="${h}" data-i18n="${k}">${t}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4 data-i18n="footer.services">Activités</h4>
        <ul>
          <li><a href="activites.html#ciel-ouvert" data-i18n="act.1.title">Mines à ciel ouvert & carrières</a></li>
          <li><a href="activites.html#souterrain" data-i18n="act.2.title">Exploitation souterraine</a></li>
          <li><a href="activites.html#recherche" data-i18n="act.3.title">Recherche minière & sondages</a></li>
          <li><a href="activites.html#pistes" data-i18n="act.4.title">Pistes d’accès</a></li>
        </ul>
      </div>
      <div>
        <h4 data-i18n="footer.contact">Contact</h4>
        <ul class="footer-contact">
          <li>${ic("phone")}<a href="tel:${SITE.phoneLink}"><span class="ltr">${SITE.phone}</span></a></li>
          <li>${ic("mail")}<a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li>${ic("pin")}<span>${SITE.address}</span></li>
          <li>${ic("clock")}<span data-i18n="footer.hours">${SITE.hours}</span></li>
        </ul>
      </div>
    </div>
    <div class="footer-giant" aria-hidden="true">SOMIMAM</div>
  </div>
  <div class="footer-bottom"><div class="wrap" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px">
    <span>© ${SITE.year} ${SITE.legal} — <span data-i18n="footer.rights">Tous droits réservés.</span></span>
    <span><a href="mentions-legales.html" data-i18n="footer.legal">Mentions légales</a></span>
  </div></div>`;

  // Boutons flottants + jauge de profondeur
  document.body.insertAdjacentHTML("beforeend", `
  <div class="float-actions">
    <button class="fab fab--top" type="button" aria-label="Haut de page">${ic("up")}</button>
    <a class="fab fab--wa" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">${ic("whatsapp")}</a>
  </div>
  <div class="depth-gauge" aria-hidden="true">
    <span data-i18n="depth">Profondeur</span>
    <div class="depth-gauge__bar"><div class="depth-gauge__fill"></div></div>
    <span class="depth-gauge__val">0 m</span>
  </div>`);
}

/* Remplit les éléments [data-site="phone|email|address|..."] */
function fillSiteData() {
  document.querySelectorAll("[data-site]").forEach((el) => {
    const k = el.dataset.site;
    if (SITE[k] !== undefined) el.textContent = SITE[k];
    if (el.tagName === "A") {
      if (k === "phone") el.href = `tel:${SITE.phoneLink}`;
      if (k === "email") el.href = `mailto:${SITE.email}`;
    }
  });
  document.querySelectorAll("[data-site-href]").forEach((el) => {
    const k = el.dataset.siteHref;
    if (k === "phone") el.href = `tel:${SITE.phoneLink}`;
    if (k === "email") el.href = `mailto:${SITE.email}`;
    if (k === "whatsapp") el.href = `https://wa.me/${SITE.whatsapp}`;
  });
}

/* --------------------------------------------------------------------------
   4. TRADUCTIONS (FR / EN / AR)
   Le français est lu directement dans le HTML ; EN et AR sont dans i18n.js
   -------------------------------------------------------------------------- */
const I18N = window.I18N || { en: {}, ar: {} };
I18N.fr = I18N.fr || {};

function captureFrench() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (!(k in I18N.fr)) I18N.fr[k] = el.innerHTML;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const k = el.dataset.i18nPh;
    if (!(k in I18N.fr)) I18N.fr[k] = el.getAttribute("placeholder") || "";
  });
  document.querySelectorAll("[data-i18n-content]").forEach((el) => {
    const k = el.dataset.i18nContent;
    if (!(k in I18N.fr)) I18N.fr[k] = el.getAttribute("content") || "";
  });
}
function t(key) {
  const lang = document.documentElement.lang;
  return (I18N[lang] && I18N[lang][key]) || I18N.fr[key] || "";
}
window.t = t;

function setLang(lang) {
  if (!["fr", "en", "ar"].includes(lang)) lang = "fr";
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  const dict = I18N[lang] || {};
  const pick = (k) => (lang === "fr" ? I18N.fr[k] : dict[k] ?? I18N.fr[k]);
  document.querySelectorAll("[data-i18n]").forEach((el) => { const v = pick(el.dataset.i18n); if (v != null) el.innerHTML = v; });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { const v = pick(el.dataset.i18nPh); if (v != null) el.setAttribute("placeholder", v); });
  document.querySelectorAll("[data-i18n-content]").forEach((el) => { const v = pick(el.dataset.i18nContent); if (v != null) el.setAttribute("content", v); });
  document.querySelectorAll(".lang-switch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  try { localStorage.setItem("somimam-lang", lang); } catch (e) {}
  const langField = document.querySelector('input[name="langue"]');
  if (langField) langField.value = lang;
}

function initLang() {
  captureFrench();
  let lang = new URLSearchParams(location.search).get("lang");
  if (!lang) { try { lang = localStorage.getItem("somimam-lang"); } catch (e) {} }
  if (!lang) {
    const nav = (navigator.language || "fr").slice(0, 2);
    lang = ["fr", "en", "ar"].includes(nav) ? nav : "fr";
  }
  setLang(lang);
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".lang-switch button");
    if (b) setLang(b.dataset.lang);
  });
}

/* --------------------------------------------------------------------------
   5. PHOTOS & VIDÉOS
   Déposez simplement vos fichiers dans /images et /videos avec le nom indiqué
   sur chaque emplacement : ils s’affichent automatiquement.
   -------------------------------------------------------------------------- */
function initMedia() {
  document.querySelectorAll(".media").forEach((box) => {
    const src = box.dataset.src;
    const vid = box.dataset.video;
    const label = box.dataset.label || (vid ? "Vidéo" : "Photo");
    const file = vid && !src ? vid : src || vid || "";
    if (!box.querySelector(".media__ph")) {
      box.insertAdjacentHTML("afterbegin", `<div class="media__ph">${ic(vid ? "video" : "image")}<strong>${label}</strong>${file ? `<code>${vid && src ? vid + " / " + src : file}</code>` : ""}</div>`);
    }
    const loadImage = () => {
      if (!src) return;
      const img = new Image();
      img.className = "media__img";
      img.alt = box.dataset.alt || label;
      img.loading = box.closest(".hero, .page-hero") ? "eager" : "lazy";
      img.decoding = "async";
      // L'image est insérée tout de suite dans la page (cachée sous le cadre
      // d'attente) : indispensable pour Safari et Firefox avec loading="lazy".
      img.onload = () => box.classList.add("is-loaded");
      img.onerror = () => img.remove();
      img.src = src;
      box.prepend(img);
    };
    if (vid) {
      const v = document.createElement("video");
      v.className = "media__video";
      v.muted = true; v.playsInline = true; v.preload = "metadata";
      v.setAttribute("playsinline", "");
      if (box.dataset.autoplay !== undefined) { v.autoplay = true; v.loop = true; }
      if (src) v.poster = src;
      v.addEventListener("loadeddata", () => {
        box.prepend(v); box.classList.add("is-loaded", "has-video");
        if (v.autoplay) v.play().catch(() => {});
      }, { once: true });
      v.addEventListener("error", loadImage, { once: true });
      v.src = vid;
      v.load();
    } else loadImage();
  });

  // Vidéo de présentation avec bouton lecture
  document.querySelectorAll(".video-feature").forEach((wrap) => {
    const btn = wrap.querySelector(".play-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const v = wrap.querySelector("video");
      if (!v) {
        btn.animate([{ transform: "translate(-50%,-50%) scale(1)" }, { transform: "translate(-50%,-50%) scale(.9)" }, { transform: "translate(-50%,-50%) scale(1)" }], { duration: 300 });
        return;
      }
      v.muted = false; v.controls = true; v.loop = false;
      v.play(); wrap.classList.add("is-playing");
    });
  });
}

/* --------------------------------------------------------------------------
   6. INTERACTIONS
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = document.querySelector(".site-header");
  const topBtn = document.querySelector(".fab--top");
  const gauge = document.querySelector(".depth-gauge");
  const fill = document.querySelector(".depth-gauge__fill");
  const val = document.querySelector(".depth-gauge__val");
  const maxDepth = 320; // profondeur affichée en bas de page (mètres)
  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle("is-scrolled", y > 40);
    topBtn && topBtn.classList.toggle("is-visible", y > 700);
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, y / max) : 0;
    if (gauge) {
      gauge.classList.toggle("is-visible", y > 300);
      fill.style.height = p * 100 + "%";
      val.textContent = "-" + Math.round(p * maxDepth) + " m";
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  topBtn && topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  const toggle = document.querySelector(".menu-toggle");
  toggle && toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
    toggle && toggle.setAttribute("aria-expanded", "false");
  }));
  addEventListener("keydown", (e) => { if (e.key === "Escape") document.body.classList.remove("menu-open"); });
}

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
  }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  els.forEach((e) => io.observe(e));
}

function initCounters() {
  const els = document.querySelectorAll("[data-count]");
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target; io.unobserve(el);
    const end = parseFloat(el.dataset.count); const pre = el.dataset.prefix || ""; const suf = el.dataset.suffix || "";
    const dur = 1600; const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur); const e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(end * e).toLocaleString("fr-FR") + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: .5 });
  els.forEach((e) => io.observe(e));
}

function initFilters() {
  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const target = document.querySelector(group.dataset.filterGroup);
    group.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-filter]"); if (!b) return;
      group.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const f = b.dataset.filter;
      target.querySelectorAll("[data-cat]").forEach((item) => {
        item.classList.toggle("is-hidden", f !== "all" && !item.dataset.cat.split(" ").includes(f));
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. FORMULAIRE DE CONSULTATION
   -------------------------------------------------------------------------- */
function initForm() {
  const form = document.getElementById("consultation-form");
  if (!form) return;
  const status = form.querySelector(".form-status");
  const drop = form.querySelector(".dropzone");
  const input = drop && drop.querySelector("input[type=file]");
  const list = form.querySelector(".file-list");
  const MAX = 10 * 1024 * 1024; // 10 Mo au total

  // Préremplir la nature des travaux via ?type=
  const pre = new URLSearchParams(location.search).get("type");
  if (pre) { const c = form.querySelector(`input[name="travaux[]"][value="${pre}"]`); if (c) c.checked = true; }

  const showFiles = () => {
    list.innerHTML = "";
    [...input.files].forEach((f) => list.insertAdjacentHTML("beforeend", `<li><span>${f.name.replace(/[<>&]/g, "")}</span><small>${(f.size / 1048576).toFixed(1)} Mo</small></li>`));
  };
  if (input) {
    input.addEventListener("change", showFiles);
    ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, () => drop.classList.add("is-over")));
    ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, () => drop.classList.remove("is-over")));
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form-status";
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (!form.querySelector('input[name="travaux[]"]:checked')) {
      status.textContent = t("form.works"); status.className = "form-status is-err"; return;
    }
    if (input && [...input.files].reduce((s, f) => s + f.size, 0) > MAX) {
      status.textContent = t("form.tooBig"); status.className = "form-status is-err"; return;
    }
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "send");
      status.textContent = t("form.ok"); status.className = "form-status is-ok";
      form.reset(); list && (list.innerHTML = "");
    } catch (err) {
      status.innerHTML = t("form.err") + ` <a href="mailto:${SITE.email}" style="text-decoration:underline">${SITE.email}</a>`;
      status.className = "form-status is-err";
    } finally { btn.disabled = false; }
  });
}

/* --------------------------------------------------------------------------
   8. DÉMARRAGE
   -------------------------------------------------------------------------- */
renderHeader();
renderFooter();
fillSiteData();
initLang();
initMedia();
initHeader();
initReveal();
initCounters();
initFilters();
initForm();
