// 依網址 ?lang=xx 或瀏覽器語言選語言，畫出目前頁面（data-page="privacy" 或 "support"）
(function () {
  const page = document.body.dataset.page;
  const codes = LANGS.map(l => l[0]);

  function pick() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q && codes.includes(q)) return q;
    for (const n of navigator.languages || [navigator.language || "en"]) {
      const s = n.toLowerCase();
      if (s.startsWith("zh")) return /hans|cn|sg/.test(s) ? "zh-Hans" : "zh-Hant";
      const base = s.split("-")[0];
      if (codes.includes(base)) return base;
    }
    return "en";
  }

  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const withMail = s => esc(s).replace("{email}", `<a class="mail" href="mailto:${EMAIL}">${EMAIL}</a>`);

  function render(lang) {
    const t = T[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("tagline").textContent = t.tagline;
    const nav = document.getElementById("nav");
    nav.innerHTML = ["support", "privacy"].map(p =>
      `<a href="${p}.html?lang=${lang}" class="${p === page ? "on" : ""}">${esc(t.nav[p])}</a>`).join("");
    const main = document.getElementById("main");
    if (page === "privacy") {
      const p = t.privacy;
      document.title = `${p.title} · POKE SiteCam`;
      main.innerHTML = `<h1>${esc(p.title)}</h1><p class="meta">${esc(p.updated)}</p>
        <div class="card"><p>${esc(p.intro)}</p></div>
        ${p.sections.map(([h, b]) => `<div class="card"><h2>${esc(h)}</h2><p>${esc(b)}</p></div>`).join("")}
        <div class="card"><p>${withMail(p.contact)}</p></div>`;
    } else {
      const s = t.support;
      document.title = `${s.title} · POKE SiteCam`;
      main.innerHTML = `<h1>${esc(s.title)}</h1><p class="meta">${esc(s.intro)}</p>
        <div class="card"><h2>${esc(s.contactTitle)}</h2><p>${withMail(s.contact)}</p></div>
        <div class="card"><h2>${esc(s.faqTitle)}</h2>
          ${s.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}
        </div>`;
    }
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  }

  const sel = document.getElementById("lang");
  sel.innerHTML = LANGS.map(([c, n]) => `<option value="${c}">${n}</option>`).join("");
  const start = pick();
  sel.value = start;
  sel.addEventListener("change", () => render(sel.value));
  render(start);
})();
