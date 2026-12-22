import { mountPage, ICONS } from '../shell.js';
import { SCHEDULE_ITEMS, PRICING_DATA } from '../../data/siteData.js';
import { buildPlanWhatsAppUrl } from '../../config/integrations.js';

let discFilter = 'all';
let ageFilter = 'all';
let priceDisc = 'mma';

function renderTimetable(lang) {
  const isAr = lang === 'ar';
  const rows = SCHEDULE_ITEMS.filter((item) => {
    return (discFilter === 'all' || item.discipline === discFilter) &&
           (ageFilter === 'all' || item.ageGroup === ageFilter);
  });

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

function renderPricingTableBody(lang) {
  const isAr = lang === 'ar';
  const track = PRICING_DATA[priceDisc];

  return track.tiers
    .map((tier) => {
      const planMsg = isAr
        ? `باقة ${tier.name.ar} (${tier.duration.ar}) - ${track.label.ar} (3 أيام: ${tier.price3} ر.س / 6 أيام: ${tier.price6} ر.س)`
        : `${tier.name.en} (${tier.duration.en}) - ${track.label.en} (3d: ${tier.price3} SAR / 6d: ${tier.price6} SAR)`;

      return `
        <tr>
          <td>
            <strong>${tier.name[lang]}</strong>
            ${tier.badge ? `<span class="tier-popular">${tier.badge[lang]}</span>` : ''}
          </td>
          <td class="muted">${tier.duration[lang]}</td>
          <td class="price-cell">${tier.price3.toLocaleString('en-US')} <small>${isAr ? 'ر.س' : 'SAR'}</small></td>
          <td class="price-cell">${tier.price6.toLocaleString('en-US')} <small>${isAr ? 'ر.س' : 'SAR'}</small></td>
          <td style="text-align: end;">
            <a class="btn btn--primary btn--sm" href="${buildPlanWhatsAppUrl({ planTitle: planMsg, lang })}" target="_blank" rel="noopener noreferrer">
              ${isAr ? 'اشترك عبر واتساب' : 'Subscribe'}
            </a>
          </td>
        </tr>
      `;
    })
    .join('');
}

function renderPrograms(lang) {
  const isAr = lang === 'ar';

  return `
    <section class="page-intro">
      <div class="container page-intro__inner">
        <div class="page-intro__copy">
          <div class="meta-line" style="margin-bottom: 8px;">
            <span class="gold-dot"></span>
            <span>${isAr ? 'رجال وأولاد فقط · من 5 إلى +18 سنة' : 'Men & Boys Only · Ages 5 to 18+'}</span>
          </div>
          <h1 class="display-xl">${isAr ? 'الفئات والأوقات والاشتراكات' : 'Schedule & Memberships'}</h1>
          <p>
            ${
              isAr
                ? 'كل أوقات الحصص وأسعار الباقات لمساري 3 أيام مرنة و6 أيام أسبوعياً في جدولين مباشرين بدون تعقيد.'
                : 'Every class time and full 3-day vs. 6-day membership pricing in two clean, scannable views.'
            }
          </p>
        </div>
        <button type="button" class="btn btn--primary" data-open-trial>${isAr ? 'جرب 3 أيام مجاناً' : 'Claim 3-Day Free Trial'}</button>
      </div>
    </section>

    <!-- CONSOLIDATED BLOCK 1: SCHEDULE & AGE GROUPS -->
    <section class="band band--tight">
      <div class="container">
        <div class="hub-shell">
          <div class="hub-header">
            <div>
              <h2 class="heading-md">${isAr ? 'جدول الفئات العمرية وأوقات التدريب' : 'Age Groups & Weekly Timetable'}</h2>
              <p class="subtle" style="margin: 4px 0 0; font-size: 0.85rem;">${isAr ? 'السبت إلى الخميس · يوم الجمعة إجازة أسبوعية' : 'Saturday to Thursday · Friday closed'}</p>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 10px;">
              <div class="filter-pills">
                <button type="button" class="pill-btn ${discFilter === 'all' ? 'is-active' : ''}" data-disc-filter="all">${isAr ? 'الكل' : 'All'}</button>
                <button type="button" class="pill-btn ${discFilter === 'mma' ? 'is-active' : ''}" data-disc-filter="mma">${isAr ? 'فنون قتالية' : 'MMA'}</button>
                <button type="button" class="pill-btn ${discFilter === 'boxing' ? 'is-active' : ''}" data-disc-filter="boxing">${isAr ? 'ملاكمة' : 'Boxing'}</button>
              </div>
              <div class="filter-pills">
                <button type="button" class="pill-btn ${ageFilter === 'all' ? 'is-active' : ''}" data-age-filter="all">${isAr ? 'كل الأعمار' : 'All Ages'}</button>
                <button type="button" class="pill-btn ${ageFilter === 'kids' ? 'is-active' : ''}" data-age-filter="kids">${isAr ? '5–10' : '5–10'}</button>
                <button type="button" class="pill-btn ${ageFilter === 'youth' ? 'is-active' : ''}" data-age-filter="youth">${isAr ? '9–17' : '9–17'}</button>
                <button type="button" class="pill-btn ${ageFilter === 'adults' ? 'is-active' : ''}" data-age-filter="adults">${isAr ? '18+' : '18+'}</button>
              </div>
            </div>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${isAr ? 'الحصة والمدرب' : 'Class & Coach'}</th>
                  <th>${isAr ? 'الفئة العمرية' : 'Age Group'}</th>
                  <th>${isAr ? 'الأيام' : 'Days'}</th>
                  <th>${isAr ? 'الوقت' : 'Time'}</th>
                  <th>${isAr ? 'التكرار' : 'Frequency'}</th>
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

    <!-- CONSOLIDATED BLOCK 2: SIDE-BY-SIDE MEMBERSHIP MATRIX + PT + TAMARA/TABBY -->
    <section id="memberships" class="band band--tight" style="padding-top: 0;">
      <div class="container">
        <div class="hub-shell">
          <div class="hub-header">
            <div>
              <h2 class="heading-md">${isAr ? 'باقات الاشتراك (مقارنة 3 أيام مقابل 6 أيام)' : 'Membership Pricing (3-Day vs. 6-Day)'}</h2>
              <p class="subtle" style="margin: 4px 0 0; font-size: 0.85rem;">${isAr ? 'مسار 3 أيام يحدده المتدرب حسب تفرغه، أو مسار 6 أيام في الأسبوع.' : 'Choose 3 flexible days/week or 6 days/week.'}</p>
            </div>
            <div class="hub-tabs">
              <button type="button" id="pricing-tab-mma" class="hub-tab ${priceDisc === 'mma' ? 'is-active' : ''}" data-price-disc="mma">
                ${isAr ? 'الفنون القتالية (MMA)' : 'Martial Arts (MMA)'}
              </button>
              <button type="button" id="pricing-tab-boxing" class="hub-tab ${priceDisc === 'boxing' ? 'is-active' : ''}" data-price-disc="boxing">
                ${isAr ? 'الملاكمة (Boxing)' : 'Boxing'}
              </button>
            </div>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${isAr ? 'الباقة' : 'Tier'}</th>
                  <th>${isAr ? 'المدة' : 'Duration'}</th>
                  <th>${isAr ? '3 أيام / أسبوع (مرنة)' : '3 Days / Week'}</th>
                  <th>${isAr ? '6 أيام / أسبوع' : '6 Days / Week'}</th>
                  <th></th>
                </tr>
              </thead>
              <tbody id="pricing-tbody">
                ${renderPricingTableBody(lang)}
              </tbody>
            </table>
          </div>

          <div class="inline-note-bar">
            <div>
              <strong style="color: var(--color-ink);">${isAr ? 'التدريب الشخصي (1-on-1):' : 'Personal Training (1-on-1):'}</strong>
              ${isAr ? 'حسب التنسيق مع النادي أو المدرب.' : 'By arrangement with the club or coach.'}
              <a class="text-link" style="margin-inline-start: 10px;" href="${buildPlanWhatsAppUrl({
                planTitle: isAr ? 'التدريب الشخصي (حسب التنسيق)' : 'Personal Training (By Arrangement)',
                lang,
              })}" target="_blank" rel="noopener noreferrer">${isAr ? 'نسّق عبر واتساب' : 'Coordinate on WhatsApp'}</a>
            </div>
            <div class="bnpl-pills">
              <span class="subtle">${isAr ? 'يتوفر الاشتراك عبر:' : 'Installments:'}</span>
              <span class="bnpl-tag">Tabby · تابي</span>
              <span class="bnpl-tag">Tamara · تمارا</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function bindProgramEvents(lang) {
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

  document.querySelectorAll('[data-price-disc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      priceDisc = btn.getAttribute('data-price-disc');
      document.querySelectorAll('[data-price-disc]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const tb = document.getElementById('pricing-tbody');
      if (tb) tb.innerHTML = renderPricingTableBody(lang);
    });
  });
}

mountPage({
  pageId: 'programs',
  titles: {
    ar: 'الجدول والاشتراكات | وارير كلوب سيهات',
    en: 'Schedule & Memberships | Warrior Club KSA',
  },
  descriptions: {
    ar: 'أوقات التدريب الأسبوعية للفئات العمرية وأسعار اشتراكات الفنون القتالية والملاكمة والتدريب الشخصي مع تابي وتمارا.',
    en: 'Weekly class schedule by age group and full 3-day vs. 6-day Boxing & MMA pricing with Tabby and Tamara.',
  },
  renderContent: renderPrograms,
  afterRender: bindProgramEvents,
});
