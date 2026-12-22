import { mountPage, ICONS } from '../shell.js';
import { COACHES, SCHEDULE_ITEMS, PRICING_DATA } from '../../data/siteData.js';
import { CLUB_CONFIG, buildPlanWhatsAppUrl } from '../../config/integrations.js';

let activeHubTab = 'overview';
let activePricingDisc = 'mma';

function renderHubPanel(lang) {
  const isAr = lang === 'ar';

  if (activeHubTab === 'schedule') {
    return `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>${isAr ? 'البرنامج والمدرب' : 'Class & Coach'}</th>
              <th>${isAr ? 'الفئة العمرية' : 'Age'}</th>
              <th>${isAr ? 'الأيام' : 'Days'}</th>
              <th>${isAr ? 'الوقت' : 'Time'}</th>
              <th>${isAr ? 'النظام' : 'Track'}</th>
            </tr>
          </thead>
          <tbody>
            ${SCHEDULE_ITEMS.map(
              (item) => `
              <tr>
                <td>
                  <strong>${item.title[lang]}</strong>
                  <div class="subtle" style="font-size: 0.8rem;">${item.coach[lang]}</div>
                </td>
                <td><span class="age-tag tabular-nums">${item.age[lang]}</span></td>
                <td class="muted">${item.days[lang]}</td>
                <td class="tabular-nums ltr-isolate" style="font-weight: 600;">${isAr ? item.timeAr : item.time}</td>
                <td class="subtle" style="font-size: 0.84rem;">${item.frequency[lang]}</td>
              </tr>
            `
            ).join('')}
          </tbody>
        </table>
      </div>
      <div class="inline-note-bar">
        <span>${isAr ? 'رجال وأولاد فقط · يوم الجمعة إجازة أسبوعية.' : 'Men & Boys only · Friday closed.'}</span>
        <a class="text-link" href="./programs.html">${isAr ? 'تصفية الجدول والأسعار بالكامل' : 'Open Full Schedule & Filters'}</a>
      </div>
    `;
  }

  if (activeHubTab === 'pricing') {
    const track = PRICING_DATA[activePricingDisc];
    return `
      <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 18px;">
        <div class="filter-pills">
          <button type="button" id="hub-price-mma" class="pill-btn ${activePricingDisc === 'mma' ? 'is-active' : ''}" data-hub-price="mma">
            ${isAr ? 'الفنون القتالية (MMA · مصارعة · BJJ)' : 'Martial Arts (MMA · Wrestling · BJJ)'}
          </button>
          <button type="button" id="hub-price-boxing" class="pill-btn ${activePricingDisc === 'boxing' ? 'is-active' : ''}" data-hub-price="boxing">
            ${isAr ? 'الملاكمة (Boxing)' : 'Boxing'}
          </button>
        </div>
        <span class="subtle" style="font-size: 0.84rem;">${isAr ? '3 أيام مرنة يحددها المتدرب، أو 6 أيام أسبوعياً' : 'Flexible 3 days/wk or 6 days/wk'}</span>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>${isAr ? 'الباقة' : 'Plan'}</th>
              <th>${isAr ? 'المدة' : 'Duration'}</th>
              <th>${isAr ? '3 أيام / أسبوع (مرنة)' : '3 Days / Week'}</th>
              <th>${isAr ? '6 أيام / أسبوع' : '6 Days / Week'}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${track.tiers
              .map(
                (tier) => `
              <tr>
                <td>
                  <strong>${tier.name[lang]}</strong>
                  ${tier.badge ? `<span class="tier-popular">${tier.badge[lang]}</span>` : ''}
                </td>
                <td class="muted">${tier.duration[lang]}</td>
                <td class="price-cell">${tier.price3.toLocaleString('en-US')} <small>${isAr ? 'ر.س' : 'SAR'}</small></td>
                <td class="price-cell">${tier.price6.toLocaleString('en-US')} <small>${isAr ? 'ر.س' : 'SAR'}</small></td>
                <td style="text-align: end;">
                  <a class="btn btn--outline btn--sm" href="${buildPlanWhatsAppUrl({
                    planTitle: isAr ? `باقة ${tier.name.ar} - ${track.label.ar}` : `${tier.name.en} - ${track.label.en}`,
                    lang,
                  })}" target="_blank" rel="noopener noreferrer">
                    ${isAr ? 'اشترك' : 'Join'}
                  </a>
                </td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>

      <div class="inline-note-bar">
        <span>
          <strong style="color: var(--color-ink);">${isAr ? 'التدريب الشخصي:' : 'Personal Training:'}</strong>
          ${isAr ? 'حسب التنسيق مع النادي أو المدرب.' : 'By direct arrangement with club or coach.'}
        </span>
        <div class="bnpl-pills">
          <span class="subtle">${isAr ? 'متاح عبر:' : 'Available via:'}</span>
          <span class="bnpl-tag">Tabby · تابي</span>
          <span class="bnpl-tag">Tamara · تمارا</span>
        </div>
      </div>
    `;
  }

  // Default Tab: Consolidated Programs + Training System + Coaches in ONE glance
  return `
    <div class="hub-overview-grid">
      <div>
        <h3 class="heading-sm" style="margin-bottom: 12px;">${isAr ? 'الرياضات ونظام التدريب' : 'Disciplines & Training System'}</h3>
        <ul class="clean-list">
          <li>
            <span class="clean-list__title">${isAr ? 'الفنون القتالية المختلطة (MMA)' : 'Mixed Martial Arts (MMA)'}</span>
            <span class="clean-list__sub">${isAr ? 'قتال وقوفي + إسقاطات + تحكم أرضي' : 'Striking, takedowns & ground control'}</span>
          </li>
          <li>
            <span class="clean-list__title">${isAr ? 'الملاكمة (Boxing)' : 'Technical Boxing'}</span>
            <span class="clean-list__sub">${isAr ? 'الوقفة، الدفاع، الأكياس والميتس' : 'Footwork, defense, bag & mitt work'}</span>
          </li>
          <li>
            <span class="clean-list__title">${isAr ? 'المصارعة والجوجيتسو (BJJ No-Gi)' : 'Wrestling & BJJ No-Gi'}</span>
            <span class="clean-list__sub">${isAr ? 'قوة وظيفية وسيطرة بدون بدلة' : 'Takedowns & submission grappling'}</span>
          </li>
          <li>
            <span class="clean-list__title">${isAr ? 'نظام التدريب الجماعي' : 'Group Training Tracks'}</span>
            <span class="clean-list__sub">${isAr ? '3 أيام مرنة حسب تفرغك أو 6 أيام / أسبوع' : 'Flexible 3 days/wk or intensive 6 days/wk'}</span>
          </li>
          <li>
            <span class="clean-list__title">${isAr ? 'التدريب الشخصي (1-on-1)' : 'Personal Training (1-on-1)'}</span>
            <span class="clean-list__sub">${isAr ? 'حسب التنسيق مع النادي أو المدرب' : 'By arrangement with club or coach'}</span>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="heading-sm" style="margin-bottom: 12px;">${isAr ? 'المدربون' : 'Head Coaches'}</h3>
        <div class="coach-strip">
          ${COACHES.map(
            (c) => `
            <div class="coach-mini">
              <div class="coach-mini__head">
                <strong style="font-size: 1rem;">${c.name[lang]}</strong>
                <span class="coach-mini__role">${c.id === 'raed' ? (isAr ? 'فنون قتالية' : 'MMA') : (isAr ? 'ملاكمة' : 'Boxing')}</span>
              </div>
              <p class="muted" style="margin: 0 0 8px; font-size: 0.86rem; line-height: 1.6;">${c.bio[lang]}</p>
              <div class="subtle" style="font-size: 0.78rem;">${c.groups[lang]}</div>
            </div>
          `
          ).join('')}
        </div>
      </div>
    </div>

    <div class="inline-note-bar">
      <div class="bnpl-pills">
        <span class="subtle">${isAr ? 'يتوفر الاشتراك عبر:' : 'Installments via:'}</span>
        <span class="bnpl-tag">Tabby · تابي</span>
        <span class="bnpl-tag">Tamara · تمارا</span>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 16px;">
        <a class="text-link" href="./store.html">${isAr ? 'منتجات النادي (قلافز وشنكار)' : 'Club Pro Shop'}</a>
        <a class="text-link" href="./about.html">${isAr ? 'صفحة النادي والمرافق' : 'About & Media'}</a>
      </div>
    </div>
  `;
}

function renderHome(lang) {
  const isAr = lang === 'ar';

  return `
    <!-- BLOCK 1: CRISP WHITE EDITORIAL HERO + CLEAN PHOTOGRAPHY STAGE -->
    <section class="editorial-hero">
      <div class="container">
        <div class="editorial-hero__top">
          <div>
            <div class="meta-line" style="margin-bottom: 14px;">
              <span class="gold-dot"></span>
              <span>${isAr ? 'سيهات · المنطقة الشرقية · رجال وأولاد فقط (5 – 18+ سنة)' : 'Saihat, Eastern Province · Men & Boys Only (Ages 5–18+)'}</span>
            </div>
            <h1 class="display-xl">
              ${isAr ? 'تدريب ملاكمة وفنون قتالية بمنهج واضح وانضباط حقيقي.' : 'Boxing & Mixed Martial Arts Built on Real Discipline.'}
            </h1>
          </div>

          <div class="editorial-hero__side">
            <p class="lead">
              ${
                isAr
                  ? 'ملاكمة، MMA، مصارعة، وBJJ No-Gi في بيئة احترافية مفصولة حسب العمر، مع تجربة 3 أيام مجاناً وتوفر الاشتراك عبر تابي وتمارا.'
                  : 'Boxing, MMA, Wrestling, and BJJ No-Gi in age-separated classes — with a 3-day free trial and Tabby & Tamara installments.'
              }
            </p>
            <div class="editorial-hero__actions">
              <button type="button" class="btn btn--primary" data-open-trial>
                ${isAr ? 'احصل على 3 أيام تجربة مجاناً' : 'Claim 3-Day Free Trial'}
              </button>
              <a class="btn btn--outline" href="./register.html">
                ${isAr ? 'سجل اهتمامك' : 'Register Interest'}
              </a>
            </div>
          </div>
        </div>

        <!-- Clean Visual Gallery Stage (Photos + Direct Instagram/TikTok Reels Links) -->
        <div class="stage-mosaic">
          <div class="stage-mosaic__main" data-lightbox-src="./images/hero-arena.jpg" data-lightbox-title="${isAr ? 'صالة نادي وارير كلوب' : 'Warrior Club Main Arena'}" role="button" tabindex="0">
            <img src="./images/hero-arena.jpg" alt="${isAr ? 'صالة وارير كلوب سيهات' : 'Warrior Club Arena'}" />
            <span class="stage-chip">${isAr ? 'صالة وارير كلوب · سيهات' : 'Warrior Club · Saihat'}</span>
          </div>
          <div class="stage-mosaic__stack">
            <div class="stage-mosaic__tile" data-lightbox-src="./images/boxing-session.jpg" data-lightbox-title="${isAr ? 'الملاكمة — كابتن إسلام الأمير' : 'Boxing — Coach Islam Al-Amir'}" role="button" tabindex="0">
              <img src="./images/boxing-session.jpg" alt="${isAr ? 'تدريب ملاكمة' : 'Boxing Training'}" />
              <span class="stage-chip">${isAr ? 'الملاكمة' : 'Boxing'}</span>
            </div>
            <div class="stage-mosaic__tile" data-lightbox-src="./images/mma-grappling.jpg" data-lightbox-title="${isAr ? 'MMA والمصارعة والـ BJJ No-Gi' : 'MMA, Wrestling & BJJ No-Gi'}" role="button" tabindex="0">
              <img src="./images/mma-grappling.jpg" alt="${isAr ? 'فنون قتالية مختلطة' : 'MMA & Grappling'}" />
              <span class="stage-chip">${isAr ? 'فنون قتالية' : 'MMA · BJJ'}</span>
            </div>
            <div class="stage-mosaic__tile" data-lightbox-src="./images/kids-training.jpg" data-lightbox-title="${isAr ? 'برامج الأشبال والناشئين (5–17 سنة)' : 'Boys & Youth (Ages 5–17)'}" role="button" tabindex="0">
              <img src="./images/kids-training.jpg" alt="${isAr ? 'برامج الأولاد والناشئين' : 'Kids & Youth Classes'}" />
              <span class="stage-chip">${isAr ? 'أشبال وناشئون' : 'Kids & Youth'}</span>
            </div>
            <div class="stage-mosaic__tile" data-lightbox-src="./images/personal-training.jpg" data-lightbox-title="${isAr ? 'التدريب الشخصي 1-on-1' : 'Personal Training 1-on-1'}" role="button" tabindex="0">
              <img src="./images/personal-training.jpg" alt="${isAr ? 'تدريب شخصي' : 'Personal Training'}" />
              <span class="stage-chip">${isAr ? 'تدريب شخصي' : 'Personal 1-on-1'}</span>
            </div>
          </div>
        </div>

        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-top: 14px; font-size: 0.84rem;">
          <span class="subtle">${isAr ? 'اضغط على أي صورة للتكبير — أو شاهد المقاطع الحية للتدريبات على منصات النادي:' : 'Tap any photo to expand — or watch live training reels on our social channels:'}</span>
          <div style="display: flex; gap: 16px;">
            <a class="text-link" href="${CLUB_CONFIG.LINKS.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a class="text-link" href="${CLUB_CONFIG.LINKS.tiktok}" target="_blank" rel="noopener noreferrer">TikTok</a>
            <a class="text-link" href="${CLUB_CONFIG.LINKS.location}" target="_blank" rel="noopener noreferrer">${isAr ? 'موقع النادي' : 'Google Maps'}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- BLOCK 2: THE UNIFIED CLUB HUB (ALL KEY CLUB INFO IN ONE CLEAN INTERACTIVE GROUP) -->
    <section class="band band--tight">
      <div class="container">
        <div class="hub-shell">
          <div class="hub-header">
            <div>
              <h2 class="heading-lg">${isAr ? 'كل تفاصيل النادي في مكان واحد' : 'Everything About Warrior Club in One Place'}</h2>
            </div>

            <div class="hub-tabs" role="tablist" aria-label="${isAr ? 'أقسام المعلومات' : 'Club details'}">
              <button type="button" id="hub-tab-overview" class="hub-tab ${activeHubTab === 'overview' ? 'is-active' : ''}" data-hub-tab="overview">
                ${isAr ? 'البرامج والمدربون' : 'Programs & Coaches'}
              </button>
              <button type="button" id="hub-tab-schedule" class="hub-tab ${activeHubTab === 'schedule' ? 'is-active' : ''}" data-hub-tab="schedule">
                ${isAr ? 'الفئات والأوقات' : 'Ages & Schedule'}
              </button>
              <button type="button" id="hub-tab-pricing" class="hub-tab ${activeHubTab === 'pricing' ? 'is-active' : ''}" data-hub-tab="pricing">
                ${isAr ? 'الاشتراكات' : 'Memberships'}
              </button>
            </div>
          </div>

          <div id="hub-content-panel">
            ${renderHubPanel(lang)}
          </div>
        </div>
      </div>
    </section>

    <!-- BLOCK 3: COMPACT ACTION STRIP (ZERO BLOAT) -->
    <section class="band band--tight">
      <div class="container">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; padding-top: 28px; border-top: 1px solid var(--color-hairline);">
          <div>
            <h2 class="heading-md">${isAr ? 'تحتاج مساعدة في اختيار الفئة المناسبة؟' : 'Not sure which class fits best?'}</h2>
            <p class="muted" style="margin: 4px 0 0; font-size: 0.92rem;">
              ${isAr ? 'ابدأ بـ 3 أيام تجربة مجانية أو راسلنا مباشرة على واتساب النادي.' : 'Start with a 3-day free trial or message our team directly on WhatsApp.'}
            </p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 10px;">
            <a class="btn btn--primary" href="./register.html">${isAr ? 'سجل اهتمامك' : 'Register Interest'}</a>
            <a class="btn btn--whatsapp" href="${CLUB_CONFIG.LINKS.whatsapp}" target="_blank" rel="noopener noreferrer">
              ${ICONS.whatsapp}
              <span>${isAr ? 'واتساب النادي' : 'WhatsApp'}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function bindHomeInteractions(lang) {
  function bindPriceToggles() {
    document.querySelectorAll('[data-hub-price]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePricingDisc = btn.getAttribute('data-hub-price');
        const panel = document.getElementById('hub-content-panel');
        if (panel) {
          panel.innerHTML = renderHubPanel(lang);
          bindPriceToggles();
        }
      });
    });
  }

  document.querySelectorAll('[data-hub-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeHubTab = btn.getAttribute('data-hub-tab');
      document.querySelectorAll('[data-hub-tab]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const panel = document.getElementById('hub-content-panel');
      if (panel) {
        panel.innerHTML = renderHubPanel(lang);
        bindPriceToggles();
      }
    });
  });

  bindPriceToggles();
}

mountPage({
  pageId: 'home',
  titles: {
    ar: 'نادي وارير كلوب سيهات | ملاكمة وفنون قتالية مختلطة (MMA)',
    en: 'Warrior Club KSA | Boxing, MMA, Wrestling & BJJ in Saihat',
  },
  descriptions: {
    ar: 'نادي وارير كلوب في سيهات للملاكمة والفنون القتالية المختلطة والمصارعة والجوجيتسو للرجال والأولاد — 3 أيام تجربة مجانية وتابي وتمارا.',
    en: 'Warrior Club in Saihat — Boxing, MMA, Wrestling & BJJ No-Gi for men and boys with a 3-day free trial and Tabby & Tamara installments.',
  },
  renderContent: renderHome,
  afterRender: bindHomeInteractions,
});
