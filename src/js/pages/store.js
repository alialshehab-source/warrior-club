import { mountPage, ICONS } from '../shell.js';
import { PRODUCTS } from '../../data/siteData.js';
import { buildProductWhatsAppUrl } from '../../config/integrations.js';

let activeCategory = 'all';
const selectedSizes = {};

function renderProductCards(lang) {
  const isAr = lang === 'ar';
  const list =
    activeCategory === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCategory);

  return list
    .map((p) => {
      const currentSize = selectedSizes[p.id] || p.sizes[0];
      const waUrl = buildProductWhatsAppUrl({
        productName: p.name[lang],
        size: currentSize,
        lang,
      });

      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-card__media">
            <img src="${p.image}" alt="${p.name[lang]}" loading="lazy" />
          </div>
          <div class="product-card__body">
            <div class="product-card__meta">
              <span class="card__tag">${p.tag[lang]}</span>
              <span class="subtle" style="font-size: 0.76rem;">${p.availability[lang]}</span>
            </div>

            <h3 class="heading-sm">${p.name[lang]}</h3>
            <p class="card__desc">${p.desc[lang]}</p>

            <div>
              <div class="subtle" style="font-size: 0.78rem; margin-bottom: 8px;">${isAr ? 'اختر المقاس:' : 'Select Size:'}</div>
              <div class="size-picker">
                ${p.sizes
                  .map(
                    (sz) => `
                  <button type="button" class="size-chip ${sz === currentSize ? 'is-active' : ''}" data-size-product="${p.id}" data-size-val="${sz}">
                    ${sz}
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div style="margin-top: auto; padding-top: 8px;">
              <a class="btn btn--whatsapp btn--full btn--sm" data-product-wa="${p.id}" href="${waUrl}" target="_blank" rel="noopener noreferrer">
                ${ICONS.whatsapp}
                <span>${isAr ? 'اطلب / استفسر عبر واتساب' : 'Order / Inquire on WhatsApp'}</span>
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderStore(lang) {
  const isAr = lang === 'ar';
  const categories = [
    { id: 'all', label: { ar: 'كل المعدات', en: 'All Gear' } },
    { id: 'gloves', label: { ar: 'قلافز ملاكمة وMMA', en: 'Boxing & MMA Gloves' } },
    { id: 'protection', label: { ar: 'شنكار وحماية', en: 'Shinguards & Protection' } },
    { id: 'accessories', label: { ar: 'رباطات وملحقات', en: 'Wraps & Accessories' } },
    { id: 'apparel', label: { ar: 'ملابس النادي', en: 'Club Apparel' } },
  ];

  return `
    <section class="page-hero">
      <div class="container page-hero__inner">
        <div class="eyebrow">${isAr ? 'متجر وارير كلوب' : 'WARRIOR PRO SHOP'}</div>
        <h1 class="display-xl">${isAr ? 'معدات القتال والتدريب المعتمدة' : 'Official Club Gear & Essentials'}</h1>
        <p>
          ${
            isAr
              ? 'قلافز ملاكمة، قلافز MMA، شنكار (واقي ساق)، رباطات يد، وملابس تدريب متوفرة للطلب المباشر عبر واتساب والاستلام من فرع النادي في سيهات.'
              : 'Boxing gloves, MMA gloves, shinguards, hand wraps, and club apparel — order directly via WhatsApp for quick pickup at our Saihat facility.'
          }
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="notice-bar">
          ${
            isAr
              ? '<strong>كتالوج أولي جاهز للتحديث:</strong> يمكنك استبدال الصور وإضافة الأسعار النهائية لمنتجات النادي مباشرة من ملف البيانات، مع بقاء زر الطلب التلقائي عبر واتساب يعمل فوراً.'
              : '<strong>Starter Catalog Ready for Final Inventory:</strong> Easily update final product photos and SAR prices in the catalog data file while direct WhatsApp ordering works out of the box.'
          }
        </div>

        <div class="filter-bar">
          <div class="filter-group" role="group" aria-label="${isAr ? 'تصنيف المنتجات' : 'Product categories'}">
            ${categories
              .map(
                (cat) => `
              <button type="button" class="filter-btn ${activeCategory === cat.id ? 'is-active' : ''}" data-store-cat="${cat.id}">
                ${cat.label[lang]}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div id="store-products-grid" class="grid-3">
          ${renderProductCards(lang)}
        </div>
      </div>
    </section>
  `;
}

function bindStoreEvents(lang) {
  function attachSizeButtons() {
    document.querySelectorAll('[data-size-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-size-product');
        const sizeVal = btn.getAttribute('data-size-val');
        selectedSizes[pid] = sizeVal;

        // Update active state within that product card
        const card = document.querySelector(`[data-product-id="${pid}"]`);
        if (card) {
          card.querySelectorAll('[data-size-product]').forEach((b) => b.classList.toggle('is-active', b === btn));
          const product = PRODUCTS.find((x) => x.id === pid);
          const waBtn = card.querySelector(`[data-product-wa="${pid}"]`);
          if (product && waBtn) {
            waBtn.href = buildProductWhatsAppUrl({
              productName: product.name[lang],
              size: sizeVal,
              lang,
            });
          }
        }
      });
    });
  }

  document.querySelectorAll('[data-store-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-store-cat');
      document.querySelectorAll('[data-store-cat]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const grid = document.getElementById('store-products-grid');
      if (grid) {
        grid.innerHTML = renderProductCards(lang);
        attachSizeButtons();
      }
    });
  });

  attachSizeButtons();
}

mountPage({
  pageId: 'store',
  titles: {
    ar: 'منتجات النادي (قلافز، شنكار، معدات) | وارير كلوب سيهات',
    en: 'Club Pro Shop (Gloves, Shinguards & Gear) | Warrior Club KSA',
  },
  descriptions: {
    ar: 'تصفح منتجات ومعدات نادي وارير كلوب: قلافز ملاكمة وMMA، شنكار، رباطات يد، وملابس تدريب مع الطلب المباشر عبر واتساب.',
    en: 'Browse Warrior Club boxing gloves, MMA gloves, shinguards, hand wraps, and apparel with direct WhatsApp ordering in Saihat.',
  },
  renderContent: renderStore,
  afterRender: bindStoreEvents,
});
