(function () {
  "use strict";
  const money = n => new Intl.NumberFormat("id-ID", {style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number(n)||0);
  const productGrid = document.getElementById("product-grid");
  const journalGrid = document.getElementById("journal-posts");
  const icons = ["✿","❋","✳","❧"];
  function renderProducts() {
    const products = window.GreenaStore.getProducts();
    if (!products.length) { productGrid.innerHTML = '<div class="empty-state">No products yet. Check back soon for new everyday essentials.</div>'; return; }
    productGrid.innerHTML = products.map((p,i) => `
      <article class="product-card">
        <div class="product-art ${escapeClass(p.tone)}"><span class="product-tag">${escapeHTML(p.category || "GREENA.LE CARE")}</span><div class="mini-soap"><span>greena.le</span><small>BOTANICAL SOAP</small></div></div>
        <div class="product-info"><span class="product-category">${escapeHTML(p.category || "EVERYDAY CARE")}</span><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.description)}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><span class="add-note">${icons[i%icons.length]} MADE WITH CARE</span></div></div>
      </article>`).join("");
  }
  function renderPosts() {
    const posts = window.GreenaStore.getPosts();
    if (!posts.length) { journalGrid.innerHTML = '<div class="empty-state">No journal notes published yet.</div>'; return; }
    journalGrid.innerHTML = posts.slice(0,3).map((p,i) => `
      <article class="journal-card"><div class="journal-visual" aria-hidden="true">${icons[(i+1)%icons.length]}</div><small>${escapeHTML(p.category || "NOTES FROM NATURE")}</small><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.excerpt)}</p></article>`).join("");
  }
  function escapeHTML(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
  function escapeClass(value) { return ["sage","clay","cream","olive"].includes(value) ? value : "sage"; }
  const menu = document.querySelector(".menu-toggle"), nav = document.querySelector(".main-nav");
  menu?.addEventListener("click", () => { const open = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(open)); menu.textContent = open ? "×" : "☰"; });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menu?.setAttribute("aria-expanded","false"); if(menu) menu.textContent="☰"; }));
  const year = document.getElementById("year"); if (year) year.textContent = new Date().getFullYear();
  try { renderProducts(); renderPosts(); } catch (error) { console.error(error); productGrid.innerHTML='<div class="error-state">We could not load the catalogue. Please refresh the page.</div>'; }
  window.addEventListener("storage", event => { if (event.key === "greenale_products_v1") renderProducts(); if (event.key === "greenale_posts_v1") renderPosts(); });
})();