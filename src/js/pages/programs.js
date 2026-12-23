import { mountPage, ICONS, renderBnplLogos } from '../shell.js';
import { SCHEDULE_ITEMS, PRICING_DATA, CLASS_CONTENT, COACHES } from '../../data/siteData.js';
import { buildPlanWhatsAppUrl } from '../../config/integrations.js';

let activeMode = 'mma';
let discFilter = 'all';
let ageFilter = 'all';

function renderCarouselCards(lang) {
  const isAr = lang === 'ar';
  const track = PRICING_DATA[activeMode];

  const cards = track.tiers
    .map((tier) => {
      const mod =
        tier.id === 'gold'
          ? 'tier-card--gold'
          : tier.id === 'platinum'
            ? 'tier-card--platinum'
            : '';
      const planMsg = isAr
        ? `عضوية ${tier.name.ar} (${tier.duration.ar}) - ${track.label.ar} (3 أيام: ${tier.price3} ر.س / 6 أيام: ${tier.price6} ر.س)`
        : `${tier.name.en} (${tier.duration.en}) - ${track.label.en} (3d: ${tier.price3} SAR / 6d: ${tier.price6} SAR)`;

      return `
        <article class="tier-card ${mod}">
          <div>
            <div class="tier-card__top">
              <span class="tier-card__name">
                <span class="tier-dot tier-dot--${tier.id}"></span>
                <span>${tier.name[lang]}</span>
              </span>
              ${tier.badge ? `<span class="tier-popular">${tier.badge[lang]}</span>` : ''}
            </div>
            <div class="subtle" style="font-size: 0.84rem; margin-top: 4px;">${tier.duration[lang]}</div>

            <div class="tier-prices" style="margin-top: 16px;">
              <div class="tier-price-row">
                <span class="tier-price-label">${ICONS.calendar}<span>${isAr ? '3 أيام (مرنة)' : '3 Days (Flex)'}</span></span>
                <span class="tier-price-val">${tier.price3.toLocaleString('en-US')} <small>${isAr ? 'ر.س' : 'SAR'}</small></span>
              </div>
              <div class="tier-price-row">
                <span class="tier-price-label">${ICONS.flame}<span>${isAr ? '6 أيام / أسبوع' : '6 Days / Week'}</span></span>
                <span class="tier-price-val">${tier.price6.toLocaleString('en-US')} <small>${isAr ? 'ر.س' : 'SAR'}</small></span>
              </div>
            </div>
          </div>

          <a class="btn btn--primary btn--full btn--sm" href="${buildPlanWhatsAppUrl({ planTitle: planMsg, lang })}" target="_blank" rel="noopener noreferrer">
            ${ICONS.whatsapp}
            <span>${isAr ? 'اشترك عبر واتساب' : 'Subscribe via WhatsApp'}</span>
          </a>
        </article>
      `;
    })
    .join('');

  const coach = COACHES.find((c) => c.id === (activeMode === 'mma' ? 'raed' : 'islam'));
  const ptCard = `
    <article class="tier-card" style="background-color: var(--color-surface-soft);">
      <div>
        <div class="tier-card__top">
          <span class="tier-card__name">
            <span class="tier-dot tier-dot--pt"></span>
            <span>${isAr ? 'تدريب شخصي' : 'Personal 1-on-1'}</span>
          </span>
          <span class="tier-popular">${isAr ? 'حسب التنسيق' : 'Custom'}</span>
        </div>
        <div class="subtle" style="font-size: 0.84rem; margin-top: 4px;">${coach.name[lang]}</div>
        <div class="tier-prices" style="margin-top: 16px;">
          <div class="tier-price-row" style="background-color: var(--color-canvas);">
            <span class="tier-price-label">${ICONS.award}<span>${isAr ? 'نظام خاص' : '1-on-1 Track'}</span></span>
            <strong style="font-size: 0.84rem;">${isAr ? 'حسب التنسيق' : 'By Arrangement'}</strong>
          </div>
        </div>
      </div>
      <a class="btn btn--outline btn--full btn--sm" href="${buildPlanWhatsAppUrl({
        planTitle: isAr ? `التدريب الشخصي مع ${coach.name.ar}` : `Personal Training with ${coach.name.en}`,
        lang,
      })}" target="_blank" rel="noopener noreferrer">
        ${ICONS.whatsapp}
        <span>${isAr ? 'نسّق الآن' : 'Arrange Now'}</span>
      </a>
    </article>
  `;

  return cards + ptCard;
}

function renderTimetable(lang) {
  const isAr = lang === 'ar';
  const rows = SCHEDULE_ITEMS.filter(
    (item) =>
      (discFilter === 'all' || item.discipline === discFilter) &&
      (ageFilter === 'all' || item.ageGroup === ageFilter)
  );

  if (!rows.length) {
    return `<tr><td colspan="5" class="subtle" style="padding: 24px 12px;">${isAr ? 'لا توجد حصص مطابقة للتصفية الحالية.' : 'No classes match this filter.'}</td></tr>`;
  }

  return rows
    .map(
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
    )
    .join('');
}

function renderPrograms(lang) {
  const isAr = lang === 'ar';
  const content = CLASS_CONTENT[activeMode];

  return `
    <section class="page-intro">
      <div class="container page-intro__inner">
        <div class="page-intro__copy">
          <div class="offer-pill" style="margin-bottom: 10px;">
            ${ICONS.users}
            <span>${isAr ? 'رجال وأولاد فقط · من 5 إلى +18 سنة' : 'Men & Boys Only · Ages 5–18+'}</span>
          </div>
          <h1 class="display-xl">${isAr ? 'العضويات، محتوى الحصة، والجدول' : 'Memberships, Class Breakdown & Schedule'}</h1>
        </div>
        <button type="button" class="btn btn--primary" data-open-trial>
          ${ICONS.gift}
          <span>${isAr ? 'احصل على 3 أيام تجربة' : '3-Day Free Trial'}</span>
        </button>
      </div>
    </section>

    <!-- BLOCK 1: SWITCH + HORIZONTAL MEMBERSHIP CAROUSEL + TABBY/TAMARA LOGOS -->
    <section id="memberships" class="band band--tight" style="background-color: var(--color-surface-soft);">
      <div class="container">
        <div class="mode-bar">
          <div>
            <h2 class="heading-md">${isAr ? 'العضويات والاشتراكات' : 'Memberships'}</h2>
            <p class="subtle" style="margin: 4px 0 0; font-size: 0.86rem;">${isAr ? 'مسار 3 أيام مرنة حسب تفرغ المتدرب، أو مسار 6 أيام في الأسبوع.' : '3 flexible days/week or 6 days/week.'}</p>
          </div>
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px;">
            <div class="mode-switch" role="tablist">
              <button type="button" id="pricing-tab-mma" class="mode-switch__btn ${activeMode === 'mma' ? 'is-active' : ''}" data-prog-mode="mma">
                ${ICONS.mma}<span>${isAr ? 'الفنون القتالية (MMA)' : 'MMA'}</span>
              </button>
              <button type="button" id="pricing-tab-boxing" class="mode-switch__btn ${activeMode === 'boxing' ? 'is-active' : ''}" data-prog-mode="boxing">
                ${ICONS.boxing}<span>${isAr ? 'الملاكمة' : 'Boxing'}</span>
              </button>
            </div>
            <div class="carousel-controls">
              <button type="button" id="prog-prev" class="carousel-arrow" aria-label="${isAr ? 'السابق' : 'Prev'}">${isAr ? ICONS.chevronRight : ICONS.chevronLeft}</button>
              <button type="button" id="prog-next" class="carousel-arrow" aria-label="${isAr ? 'التالي' : 'Next'}">${isAr ? ICONS.chevronLeft : ICONS.chevronRight}</button>
            </div>
          </div>
        </div>

        <div id="prog-carousel" class="tier-carousel">
          ${renderCarouselCards(lang)}
        </div>

        <div class="bnpl-bar">
          <div class="bnpl-bar__text">
            ${ICONS.check}
            <span>${isAr ? 'متوفر نظام الاشتراك بالتقسيط عبر تابي وتمارا:' : 'Flexible installments available via Tabby & Tamara:'}</span>
          </div>
          ${renderBnplLogos('md')}
        </div>
      </div>
    </section>

    <!-- BLOCK 2: WHAT HAPPENS IN CLASS (DYNAMIC WITH SWITCH) -->
    <section class="band band--tight band--ruled">
      <div class="container">
        <h2 id="prog-class-heading" class="heading-md" style="margin-bottom: 16px;">${content.heading[lang]}</h2>
        <div id="prog-class-steps" class="class-steps">
          ${content.steps
            .map(
              (st) => `
            <div class="step-card">
              <div class="step-icon" aria-hidden="true">${ICONS[st.icon] || ICONS.check}</div>
              <div>
                <h3>${st.title[lang]}</h3>
                <p>${st.desc[lang]}</p>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- BLOCK 3: FULL FILTERABLE TIMETABLE -->
    <section id="schedule" class="band band--tight band--ruled">
      <div class="container">
        <div class="hub-shell">
          <div class="hub-header">
            <div>
              <h2 class="heading-md">${isAr ? 'الجدول الأسبوعي الكامل لجميع الفئات' : 'Complete Weekly Timetable'}</h2>
              <p class="subtle" style="margin: 4px 0 0; font-size: 0.85rem;">${isAr ? 'السبت إلى الخميس · الجمعة راحة' : 'Sat – Thu · Friday closed'}</p>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 10px;">
              <div class="filter-pills">
                <button type="button" class="pill-btn ${discFilter === 'all' ? 'is-active' : ''}" data-disc-filter="all">${isAr ? 'الكل' : 'All'}</button>
                <button type="button" class="pill-btn ${discFilter === 'mma' ? 'is-active' : ''}" data-disc-filter="mma">${isAr ? 'فنون قتالية' : 'MMA'}</button>
                <button type="button" class="pill-btn ${discFilter === 'boxing' ? 'is-active' : ''}" data-disc-filter="boxing">${isAr ? 'ملاكمة' : 'Boxing'}</button>
              </div>
              <div class="filter-pills">
                <button type="button" class="pill-btn ${ageFilter === 'all' ? 'is-active' : ''}" data-age-filter="all">${isAr ? 'كل الأعمار' : 'All Ages'}</button>
                <button type="button" class="pill-btn ${ageFilter === 'kids' ? 'is-active' : ''}" data-age-filter="kids">5–10</button>
                <button type="button" class="pill-btn ${ageFilter === 'youth' ? 'is-active' : ''}" data-age-filter="youth">9–17</button>
                <button type="button" class="pill-btn ${ageFilter === 'adults' ? 'is-active' : ''}" data-age-filter="adults">18+</button>
              </div>
            </div>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${isAr ? 'الحصة والمدرب' : 'Class & Coach'}</th>
                  <th>${isAr ? 'الفئة العمرية' : 'Age'}</th>
                  <th>${isAr ? 'الأيام' : 'Days'}</th>
                  <th>${isAr ? 'الوقت' : 'Time'}</th>
                  <th>${isAr ? 'التكرار' : 'Track'}</th>
                </tr>
              </thead>
              <tbody id="schedule-tbody">
                ${renderTimetable(lang)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  `;
}

function bindProgramEvents(lang) {
  const carousel = document.getElementById('prog-carousel');
  const prevBtn = document.getElementById('prog-prev');
  const nextBtn = document.getElementById('prog-next');

  document.querySelectorAll('[data-prog-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeMode = btn.getAttribute('data-prog-mode');
      document.querySelectorAll('[data-prog-mode]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (carousel) {
        carousel.innerHTML = renderCarouselCards(lang);
        carousel.scrollTo({ left: 0, behavior: 'smooth' });
      }
      const content = CLASS_CONTENT[activeMode];
      const h = document.getElementById('prog-class-heading');
      const stepsEl = document.getElementById('prog-class-steps');
      if (h) h.textContent = content.heading[lang];
      if (stepsEl) {
        stepsEl.innerHTML = content.steps
          .map(
            (st) => `
          <div class="step-card">
            <div class="step-icon" aria-hidden="true">${ICONS[st.icon] || ICONS.check}</div>
            <div>
              <h3>${st.title[lang]}</h3>
              <p>${st.desc[lang]}</p>
            </div>
          </div>
        `
          )
          .join('');
      }
    });
  });

  if (carousel && prevBtn && nextBtn) {
    const dirFactor = lang === 'ar' ? -1 : 1;
    prevBtn.addEventListener('click', () => carousel.scrollBy({ left: -310 * dirFactor, behavior: 'smooth' }));
    nextBtn.addEventListener('click', () => carousel.scrollBy({ left: 310 * dirFactor, behavior: 'smooth' }));
  }

  document.querySelectorAll('[data-disc-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      discFilter = btn.getAttribute('data-disc-filter');
      document.querySelectorAll('[data-disc-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const tb = document.getElementById('schedule-tbody');
      if (tb) tb.innerHTML = renderTimetable(lang);
    });
  });

  document.querySelectorAll('[data-age-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ageFilter = btn.getAttribute('data-age-filter');
      document.querySelectorAll('[data-age-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const tb = document.getElementById('schedule-tbody');
      if (tb) tb.innerHTML = renderTimetable(lang);
    });
  });
}

mountPage({
  pageId: 'programs',
  titles: {
    ar: 'الجدول والأسعار ومحتوى الحصة | وارير كلوب سيهات',
    en: 'Schedule, Memberships & Class Breakdown | Warrior Club KSA',
  },
  descriptions: {
    ar: 'عضويات الفنون القتالية والملاكمة مع تابي وتمارا، محتوى الحصص التفصيلي، والجدول الأسبوعي الكامل للفئات العمرية.',
    en: 'MMA & Boxing memberships with Tabby & Tamara, class breakdowns, and full weekly timetable by age group.',
  },
  renderContent: renderPrograms,
  afterRender: bindProgramEvents,
});
