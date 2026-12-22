import { mountPage, ICONS } from '../shell.js';
import { PRODUCTS } from '../../data/siteData.js';
import { buildProductWhatsAppUrl } from '../../config/integrations.js';

let activeCategory = 'all';
const selectedSizes = {};

function renderProducts(lang) {
  const isAr = lang === 'ar';
  const list = activeCategory === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCategory);

  return list
    .map((p) => {
      const currentSize = selectedSizes[p.id] || p.sizes[0];
      const waUrl = buildProductWhatsAppUrl({
        productName: p.name[lang],
        size: currentSize,
        lang,
      });

      return `
        <article class="product-item" data-product-id="${p.id}">
          <div class="product-item__img">
            <img src="${p.image}" alt="${p.name[lang]}" loading="lazy" />
          </div>
          <div class="product-item__body">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 0.78rem;">
              <span style="font-weight: 600; color: var(--color-gold);">${p.tag[lang]}</span>
              <span class="subtle">${isAr ? 'استلام من النادي / واتساب' : 'Club / WhatsApp'}</span>
            </div>
            <h2 class="heading-sm">${p.name[lang]}</h2>
            <p class="muted" style="margin: 0; font-size: 0.87rem; line-height: 1.6;">${p.desc[lang]}</p>

            <div class="size-row">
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

            <div style="margin-top: auto;">
              <a class="btn btn--primary btn--full btn--sm" data-product-wa="${p.id}" href="${waUrl}" target="_blank" rel="noopener noreferrer">
                ${ICONS.whatsapp}
                <span>${isAr ? 'اطلب عبر واتساب' : 'Order via WhatsApp'}</span>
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
    { id: 'all', label: { ar: 'الكل', en: 'All' } },
    { id: 'gloves', label: { ar: 'قلافز', en: 'Gloves' } },
    { id: 'protection', label: { ar: 'شنكار وحماية', en: 'Shinguards' } },
    { id: 'accessories', label: { ar: 'رباطات وملحقات', en: 'Accessories' } },
    { id: 'apparel', label: { ar: 'ملابس', en: 'Apparel' } },
  ];

  return `
    <section class="page-intro">
      <div class="container page-intro__inner">
        <div class="page-intro__copy">
          <div class="meta-line" style="margin-bottom: 8px;">
            <span class="gold-dot"></span>
            <span>${isAr ? 'متجر النادي · قائمة أولية قابلة للتحديث' : 'Club Shop · Starter Catalog'}</span>
          </div>
          <h1 class="display-xl">${isAr ? 'منتجات ومعدات النادي' : 'Club Gear & Equipment'}</h1>
          <p>
            ${
              isAr
                ? 'اختر المنتج والمقاس المناسب واطلب مباشرة عبر واتساب النادي للاستلام من فرع سيهات.'
                : 'Select your item and size, then tap WhatsApp for direct ordering and pickup in Saihat.'
            }
          </p>
        </div>

        <div class="filter-pills">
          ${categories
            .map(
              (cat) => `
            <button type="button" class="pill-btn ${activeCategory === cat.id ? 'is-active' : ''}" data-store-cat="${cat.id}">
              ${cat.label[lang]}
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="band band--tight">
      <div class="container">
        <div id="store-products-grid" class="grid-3">
          ${renderProducts(lang)}
        </div>
      </div>
    </section>
  `;
}

function bindStoreEvents(lang) {
  function attachSizeListeners() {
    document.querySelectorAll('[data-size-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-size-product');
        const sz = btn.getAttribute('data-size-val');
        selectedSizes[pid] = sz;
        const card = document.querySelector(`[data-product-id="${pid}"]`);
        if (card) {
          card.querySelectorAll('[data-size-product]').forEach((b) => b.classList.toggle('is-active', b === btn));
          const product = PRODUCTS.find((x) => x.id === pid);
          const waBtn = card.querySelector(`[data-product-wa="${pid}"]`);
          if (product && waBtn) {
            waBtn.href = buildProductWhatsAppUrl({
              productName: product.name[lang],
              size: sz,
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
        grid.innerHTML = renderProducts(lang);
        attachSizeListeners();
      }
    });
  });

  attachSizeListeners();
}

mountPage({
  pageId: 'store',
  titles: {
    ar: 'المنتجات | وارير كلوب سيهات',
    en: 'Pro Shop | Warrior Club KSA',
  },
  descriptions: {
    ar: 'منتجات ومعدات نادي وارير كلوب: قلافز ملاكمة وMMA، شنكار، رباطات يد، وملابس تدريب بالطلب عبر واتساب.',
    en: 'Warrior Club boxing gloves, MMA gloves, shinguards, wraps, and apparel with direct WhatsApp ordering.',
  },
  renderContent: renderStore,
  afterRender: bindStoreEvents,
});
