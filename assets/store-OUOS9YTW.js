import{m as v,c as p,I as g}from"./shell-BtVPFAqQ.js";import{b as n}from"./siteData-CQVUboEa.js";let d="all";const u={};function m(e){const i=e==="ar";return(d==="all"?n:n.filter(t=>t.category===d)).map(t=>{const s=u[t.id]||t.sizes[0],o=p({productName:t.name[e],size:s,lang:e});return`
        <article class="product-item" data-product-id="${t.id}">
          <div class="product-item__img">
            <img src="${t.image}" alt="${t.name[e]}" loading="lazy" />
          </div>
          <div class="product-item__body">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 0.78rem;">
              <span style="font-weight: 600; color: var(--color-gold);">${t.tag[e]}</span>
              <span class="subtle">${i?"استلام من النادي / واتساب":"Club / WhatsApp"}</span>
            </div>
            <h2 class="heading-sm">${t.name[e]}</h2>
            <p class="muted" style="margin: 0; font-size: 0.87rem; line-height: 1.6;">${t.desc[e]}</p>

            <div class="size-row">
              ${t.sizes.map(r=>`
                <button type="button" class="size-chip ${r===s?"is-active":""}" data-size-product="${t.id}" data-size-val="${r}">
                  ${r}
                </button>
              `).join("")}
            </div>

            <div style="margin-top: auto;">
              <a class="btn btn--primary btn--full btn--sm" data-product-wa="${t.id}" href="${o}" target="_blank" rel="noopener noreferrer">
                ${g.whatsapp}
                <span>${i?"اطلب عبر واتساب":"Order via WhatsApp"}</span>
              </a>
            </div>
          </div>
        </article>
      `}).join("")}function h(e){const i=e==="ar";return`
    <section class="page-intro">
      <div class="container page-intro__inner">
        <div class="page-intro__copy">
          <div class="meta-line" style="margin-bottom: 8px;">
            <span class="gold-dot"></span>
            <span>${i?"متجر النادي · قائمة أولية قابلة للتحديث":"Club Shop · Starter Catalog"}</span>
          </div>
          <h1 class="display-xl">${i?"منتجات ومعدات النادي":"Club Gear & Equipment"}</h1>
          <p>
            ${i?"اختر المنتج والمقاس المناسب واطلب مباشرة عبر واتساب النادي للاستلام من فرع سيهات.":"Select your item and size, then tap WhatsApp for direct ordering and pickup in Saihat."}
          </p>
        </div>

        <div class="filter-pills">
          ${[{id:"all",label:{ar:"الكل",en:"All"}},{id:"gloves",label:{ar:"قلافز",en:"Gloves"}},{id:"protection",label:{ar:"شنكار وحماية",en:"Shinguards"}},{id:"accessories",label:{ar:"رباطات وملحقات",en:"Accessories"}},{id:"apparel",label:{ar:"ملابس",en:"Apparel"}}].map(t=>`
            <button type="button" class="pill-btn ${d===t.id?"is-active":""}" data-store-cat="${t.id}">
              ${t.label[e]}
            </button>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="band band--tight">
      <div class="container">
        <div id="store-products-grid" class="grid-3">
          ${m(e)}
        </div>
      </div>
    </section>
  `}function b(e){function i(){document.querySelectorAll("[data-size-product]").forEach(a=>{a.addEventListener("click",()=>{const t=a.getAttribute("data-size-product"),s=a.getAttribute("data-size-val");u[t]=s;const o=document.querySelector(`[data-product-id="${t}"]`);if(o){o.querySelectorAll("[data-size-product]").forEach(c=>c.classList.toggle("is-active",c===a));const r=n.find(c=>c.id===t),l=o.querySelector(`[data-product-wa="${t}"]`);r&&l&&(l.href=p({productName:r.name[e],size:s,lang:e}))}})})}document.querySelectorAll("[data-store-cat]").forEach(a=>{a.addEventListener("click",()=>{d=a.getAttribute("data-store-cat"),document.querySelectorAll("[data-store-cat]").forEach(s=>s.classList.toggle("is-active",s===a));const t=document.getElementById("store-products-grid");t&&(t.innerHTML=m(e),i())})}),i()}v({pageId:"store",titles:{ar:"المنتجات | وارير كلوب سيهات",en:"Pro Shop | Warrior Club KSA"},descriptions:{ar:"منتجات ومعدات نادي وارير كلوب: قلافز ملاكمة وMMA، شنكار، رباطات يد، وملابس تدريب بالطلب عبر واتساب.",en:"Warrior Club boxing gloves, MMA gloves, shinguards, wraps, and apparel with direct WhatsApp ordering."},renderContent:h,afterRender:b});
