import { mountPage, ICONS } from '../shell.js';
import { SCHEDULE_ITEMS, PRICING_DATA } from '../../data/siteData.js';
import { buildPlanWhatsAppUrl } from '../../config/integrations.js';

let activeDisciplineFilter = 'all';
let activeAgeFilter = 'all';
let pricingDiscipline = 'mma';
let pricingDays = '3';

function renderScheduleRows(lang) {
  const isAr = lang === 'ar';
  const filtered = SCHEDULE_ITEMS.filter((item) => {
    const matchDisc = activeDisciplineFilter === 'all' || item.discipline === activeDisciplineFilter;
    const matchAge = activeAgeFilter === 'all' || item.ageGroup === activeAgeFilter;
    return matchDisc && matchAge;
  });

  if (!filtered.length) {
    return `<div style="padding: 32px 0; color: var(--color-ink-subtle);">${isAr ? 'لا توجد حصص مطابقة للتصفية الحالية.' : 'No sessions match the selected filters.'}</div>`;
  }

  return filtered
    .map(
      (item) => `
      <div class="schedule-row">
        <div class="schedule-row__discipline">
          <span>${item.title[lang]}</span>
          <small>${item.coach[lang]}</small>
        </div>
        <div><span class="schedule-row__age tabular-nums">${item.age[lang]}</span></div>
        <div class="schedule-row__days">${item.days[lang]}</div>
        <div class="schedule-row__time ltr-isolate">${isAr ? item.timeAr : item.time}</div>
        <div class="schedule-row__freq">${item.frequency[lang]}</div>
      </div>
    `
    )
    .join('');
}

function renderPricingCards(lang) {
  const isAr = lang === 'ar';
  const track = PRICING_DATA[pricingDiscipline];
  const isSix = pricingDays === '6';

  return track.tiers
    .map((tier) => {
      const price = isSix ? tier.price6 : tier.price3;
      const altPrice = isSix ? tier.price3 : tier.price6;
      const daysText = isSix
        ? isAr ? '6 أيام في الأسبوع (السبت – الخميس)' : '6 Days / Week (Sat – Thu)'
        : isAr ? '3 أيام في الأسبوع (مرنة حسب تفرغك)' : '3 Days / Week (Flexible Choice)';
      const planSummary = isAr
        ? `باقة ${tier.name.ar} (${tier.duration.ar}) - ${track.label.ar} - ${daysText} (${price} ر.س)`
        : `${tier.name.en} (${tier.duration.en}) - ${track.label.en} - ${daysText} (${price} SAR)`;

      return `
        <article class="pricing-card ${tier.featured ? 'pricing-card--featured' : ''}">
          <div>
            <div class="pricing-card__head">
              <div class="pricing-card__tier">
                <h3 class="heading-sm">${tier.name[lang]}</h3>
                ${tier.badge ? `<span class="pricing-card__badge">${tier.badge[lang]}</span>` : ''}
              </div>
              <div class="pricing-card__duration">${tier.duration[lang]}</div>
              <div class="pricing-card__price">
                <span class="pricing-card__amount tabular-nums">${price.toLocaleString('en-US')}</span>
                <span class="pricing-card__currency">${isAr ? 'ر.س' : 'SAR'}</span>
              </div>
              <div class="subtle" style="font-size: 0.8rem; margin-top: 6px;">
                ${
                  isSix
                    ? isAr ? `مسار 3 أيام: ${altPrice.toLocaleString('en-US')} ر.س` : `3-Day Track: ${altPrice.toLocaleString('en-US')} SAR`
                    : isAr ? `مسار 6 أيام: ${altPrice.toLocaleString('en-US')} ر.س` : `6-Day Track: ${altPrice.toLocaleString('en-US')} SAR`
                }
              </div>
            </div>

            <ul class="pricing-card__features" style="margin-top: 20px;">
              <li>${ICONS.check}<span>${daysText}</span></li>
              <li>${ICONS.check}<span>${track.label[lang]}</span></li>
              <li>${ICONS.check}<span>${isAr ? 'متاح الاشتراك عبر تابي وتمارا' : 'Tabby & Tamara installments available'}</span></li>
            </ul>
          </div>

          <a class="btn ${tier.featured ? 'btn--primary' : 'btn--secondary'} btn--full btn--sm" href="${buildPlanWhatsAppUrl({ planTitle: planSummary, lang })}" target="_blank" rel="noopener noreferrer">
            ${ICONS.whatsapp}
            <span>${isAr ? 'اشترك عبر واتساب' : 'Subscribe via WhatsApp'}</span>
          </a>
        </article>
      `;
    })
    .join('');
}

function renderPrograms(lang) {
  const isAr = lang === 'ar';

  return `
    <section class="page-hero">
      <div class="container page-hero__inner">
        <div class="eyebrow">${isAr ? 'الفئات العمرية · الجدول · الاشتراكات' : 'AGE GROUPS · SCHEDULE · MEMBERSHIPS'}</div>
        <h1 class="display-xl">${isAr ? 'أوقات التدريب وباقات الاشتراك' : 'Training Schedule & Membership Plans'}</h1>
        <p>
          ${
            isAr
              ? 'حصص مفصولة حسب العمر والمستوى للرجال والأولاد فقط، مع مرونة اختيار 3 أيام أو 6 أيام في الأسبوع، وتوفر الاشتراك عبر تابي وتمارا.'
              : 'Age-separated classes for men and boys only, with flexible 3-day or 6-day weekly plans and Tabby & Tamara installment options.'
          }
        </p>
      </div>
    </section>

    <!-- AGE GROUPS OVERVIEW -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-header__copy">
            <div class="eyebrow">${isAr ? 'الفئات العمرية (رجال وأولاد فقط)' : 'AGE BRACKETS (MEN & BOYS ONLY)'}</div>
            <h2 class="display-lg">${isAr ? 'برامج مخصصة لكل مرحلة عمرية' : 'Dedicated Pathways for Every Age Group'}</h2>
          </div>
        </div>

        <div class="grid-4">
          <article class="card">
            <div class="card__body">
              <span class="card__tag tabular-nums">${isAr ? '5 – 8 سنوات' : 'AGES 5 – 8'}</span>
              <h3 class="heading-sm">${isAr ? 'فنون قتالية — أشبال' : 'Kids Martial Arts'}</h3>
              <p class="card__desc">${isAr ? 'الأحد · الثلاثاء · الخميس (3:00 – 3:45 مساءً). تأسيس حركي وانضباط وثقة بالنفس.' : 'Sun · Tue · Thu (3:00 – 3:45 PM). Motor coordination, discipline, and safe fundamentals.'}</p>
            </div>
          </article>

          <article class="card">
            <div class="card__body">
              <span class="card__tag tabular-nums">${isAr ? '8 – 10 سنوات' : 'AGES 8 – 10'}</span>
              <h3 class="heading-sm">${isAr ? 'ملاكمة — أشبال' : 'Kids Boxing'}</h3>
              <p class="card__desc">${isAr ? 'السبت · الاثنين · الأربعاء (3:00 – 3:45 مساءً). وقفة الملاكمة وحركة القدمين والتركيز.' : 'Sat · Mon · Wed (3:00 – 3:45 PM). Boxing stance, footwork, and focus in a structured group.'}</p>
            </div>
          </article>

          <article class="card">
            <div class="card__body">
              <span class="card__tag tabular-nums">${isAr ? '9 – 17 سنة' : 'AGES 9 – 17'}</span>
              <h3 class="heading-sm">${isAr ? 'الناشئون (فنون قتالية وملاكمة)' : 'Youth (MMA & Boxing)'}</h3>
              <p class="card__desc">${isAr ? 'السبت – الخميس: فنون قتالية (4:00 – 5:00م) وملاكمة (5:00 – 6:00م). بناء قتالي وبدني متكامل.' : 'Sat – Thu: Martial Arts (4:00 – 5:00 PM) & Boxing (5:00 – 6:00 PM). Complete athletic progression.'}</p>
            </div>
          </article>

          <article class="card">
            <div class="card__body">
              <span class="card__tag tabular-nums">${isAr ? '18+ سنة' : 'AGES 18+'}</span>
              <h3 class="heading-sm">${isAr ? 'الكبار (ملاكمة وفنون قتالية)' : 'Adults (Boxing & MMA)'}</h3>
              <p class="card__desc">${isAr ? 'السبت – الخميس: ملاكمة (6:30 – 7:45م) وفنون قتالية (7:45 – 9:00م). للمبتدئين والمتقدمين.' : 'Sat – Thu: Boxing (6:30 – 7:45 PM) & Martial Arts (7:45 – 9:00 PM). Open to beginners & advanced.'}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- INTERACTIVE TIMETABLE -->
    <section id="schedule" class="section section--alt">
      <div class="container">
        <div class="section-header">
          <div class="section-header__copy">
            <div class="eyebrow">${isAr ? 'الجدول الأسبوعي' : 'WEEKLY TIMETABLE'}</div>
            <h2 class="display-lg">${isAr ? 'أوقات التدريب لكل فئة عمرية' : 'Class Schedule by Discipline & Age'}</h2>
            <p>${isAr ? 'صفِّ الجدول حسب الرياضة أو الفئة العمرية للوصول السريع إلى حصتك. يوم الجمعة إجازة أسبوعية.' : 'Filter by discipline or age group to find your session instantly. Friday is our weekly rest day.'}</p>
          </div>
        </div>

        <div class="filter-bar">
          <div class="filter-group" role="group" aria-label="${isAr ? 'تصفية حسب الرياضة' : 'Filter by discipline'}">
            <button type="button" class="filter-btn ${activeDisciplineFilter === 'all' ? 'is-active' : ''}" data-disc-filter="all">${isAr ? 'جميع الرياضات' : 'All Disciplines'}</button>
            <button type="button" class="filter-btn ${activeDisciplineFilter === 'mma' ? 'is-active' : ''}" data-disc-filter="mma">${isAr ? 'الفنون القتالية (MMA)' : 'Martial Arts (MMA)'}</button>
            <button type="button" class="filter-btn ${activeDisciplineFilter === 'boxing' ? 'is-active' : ''}" data-disc-filter="boxing">${isAr ? 'الملاكمة (Boxing)' : 'Boxing'}</button>
          </div>

          <div class="filter-group" role="group" aria-label="${isAr ? 'تصفية حسب الفئة العمرية' : 'Filter by age group'}">
            <button type="button" class="filter-btn ${activeAgeFilter === 'all' ? 'is-active' : ''}" data-age-filter="all">${isAr ? 'كل الأعمار' : 'All Ages'}</button>
            <button type="button" class="filter-btn ${activeAgeFilter === 'kids' ? 'is-active' : ''}" data-age-filter="kids">${isAr ? 'أشبال (5–10)' : 'Kids (5–10)'}</button>
            <button type="button" class="filter-btn ${activeAgeFilter === 'youth' ? 'is-active' : ''}" data-age-filter="youth">${isAr ? 'ناشئون (9–17)' : 'Youth (9–17)'}</button>
            <button type="button" class="filter-btn ${activeAgeFilter === 'adults' ? 'is-active' : ''}" data-age-filter="adults">${isAr ? 'كبار (18+)' : 'Adults (18+)'}</button>
          </div>
        </div>

        <div class="schedule-table">
          <div class="schedule-row schedule-row--head" aria-hidden="true">
            <span>${isAr ? 'الحصة والمدرب' : 'CLASS & COACH'}</span>
            <span>${isAr ? 'الفئة العمرية' : 'AGE GROUP'}</span>
            <span>${isAr ? 'الأيام' : 'DAYS'}</span>
            <span>${isAr ? 'الوقت' : 'TIME'}</span>
            <span>${isAr ? 'التكرار الأسبوعي' : 'FREQUENCY'}</span>
          </div>
          <div id="schedule-rows-container">
            ${renderScheduleRows(lang)}
          </div>
        </div>
      </div>
    </section>

    <!-- MEMBERSHIPS & PRICING -->
    <section id="memberships" class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-header__copy">
            <div class="eyebrow">${isAr ? 'باقات التدريب الجماعي' : 'GROUP MEMBERSHIPS'}</div>
            <h2 class="display-lg">${isAr ? 'أسعار الاشتراكات (ريال سعودي)' : 'Membership Pricing (SAR)'}</h2>
            <p>
              ${
                isAr
                  ? 'يتوفر نظامان للتدريب الجماعي: 3 أيام في الأسبوع يحددها المتدرب حسب تفرغه، أو 6 أيام في الأسبوع. بدّل بين الرياضة وعدد الأيام أدناه:'
                  : 'Two group training tracks are available: 3 flexible days/week chosen by the trainee, or 6 days/week. Toggle discipline and weekly frequency below:'
              }
            </p>
          </div>
        </div>

        <div class="pricing-controls">
          <div class="segmented" role="tablist" aria-label="${isAr ? 'اختر الرياضة' : 'Select Discipline'}">
            <button type="button" id="pricing-tab-mma" class="segmented__btn ${pricingDiscipline === 'mma' ? 'is-active' : ''}" data-pricing-disc="mma">
              ${isAr ? 'الفنون القتالية (MMA)' : 'Martial Arts (MMA)'}
            </button>
            <button type="button" id="pricing-tab-boxing" class="segmented__btn ${pricingDiscipline === 'boxing' ? 'is-active' : ''}" data-pricing-disc="boxing">
              ${isAr ? 'الملاكمة (Boxing)' : 'Boxing'}
            </button>
          </div>

          <div class="segmented" role="tablist" aria-label="${isAr ? 'اختر عدد الأيام' : 'Select Weekly Days'}">
            <button type="button" id="pricing-days-3" class="segmented__btn ${pricingDays === '3' ? 'is-active' : ''}" data-pricing-days="3">
              ${isAr ? '3 أيام في الأسبوع (مرنة)' : '3 Days / Week (Flexible)'}
            </button>
            <button type="button" id="pricing-days-6" class="segmented__btn ${pricingDays === '6' ? 'is-active' : ''}" data-pricing-days="6">
              ${isAr ? '6 أيام في الأسبوع' : '6 Days / Week'}
            </button>
          </div>
        </div>

        <div id="pricing-cards-grid" class="grid-4">
          ${renderPricingCards(lang)}
        </div>

        <!-- PERSONAL TRAINING + TAMARA & TABBY -->
        <div class="grid-2" style="margin-top: 32px;">
          <div class="form-panel" style="display: flex; flex-direction: column; justify-content: space-between; gap: 20px;">
            <div>
              <div class="eyebrow">${isAr ? 'تدريب خاص 1-on-1' : '1-ON-1 COACHING'}</div>
              <h3 class="heading-md" style="margin-bottom: 10px;">${isAr ? 'التدريب الشخصي (Personal Training)' : 'Personal Training'}</h3>
              <p class="muted" style="margin: 0; font-size: 0.94rem; line-height: 1.7;">
                ${
                  isAr
                    ? 'برنامج مخصص بالكامل لمستواك وأهدافك مع الكابتن رائد الجازي (فنون قتالية) أو الكابتن إسلام الأمير (ملاكمة) — يتم تحديد الجدول والتفاصيل حسب التنسيق المباشر مع النادي أو المدرب.'
                    : 'Fully tailored 1-on-1 training with Coach Raed Al-Jazi (MMA) or Coach Islam Al-Amir (Boxing) — arranged directly with the club or coach based on your availability.'
                }
              </p>
            </div>
            <div>
              <a class="btn btn--primary" href="${buildPlanWhatsAppUrl({
                planTitle: isAr ? 'التدريب الشخصي (حسب التنسيق مع النادي أو المدرب)' : 'Personal Training (By Arrangement)',
                lang,
              })}" target="_blank" rel="noopener noreferrer">
                ${ICONS.whatsapp}
                <span>${isAr ? 'نسّق للتدريب الشخصي عبر واتساب' : 'Coordinate Personal Training'}</span>
              </a>
            </div>
          </div>

          <div class="form-panel" style="display: flex; flex-direction: column; justify-content: space-between; gap: 20px;">
            <div>
              <div class="eyebrow">${isAr ? 'مرونة السداد' : 'FLEXIBLE PAYMENT'}</div>
              <h3 class="heading-md" style="margin-bottom: 10px;">${isAr ? 'الاشتراك عبر تابي وتمارا متاح' : 'Tabby & Tamara Installments Available'}</h3>
              <p class="muted" style="margin: 0; font-size: 0.94rem; line-height: 1.7;">
                ${
                  isAr
                    ? 'نوفر لعملائنا إمكانية الاشتراك في جميع باقات الفنون القتالية والملاكمة عبر نظامي الدفع بالتقسيط تابي (Tabby) وتمارا (Tamara).'
                    : 'Memberships across both Martial Arts and Boxing programs can be paid flexibly using Tabby and Tamara installment plans.'
                }
              </p>
            </div>
            <div class="bnpl-badges">
              <span class="bnpl-pill bnpl-pill--tabby">Tabby · تابي</span>
              <span class="bnpl-pill bnpl-pill--tamara">Tamara · تمارا</span>
              <button type="button" class="btn btn--ghost btn--sm" data-open-trial>${isAr ? 'جرب 3 أيام أولاً' : 'Try 3 Days Free First'}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function bindProgramInteractions(lang) {
  document.querySelectorAll('[data-disc-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDisciplineFilter = btn.getAttribute('data-disc-filter');
      document.querySelectorAll('[data-disc-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const box = document.getElementById('schedule-rows-container');
      if (box) box.innerHTML = renderScheduleRows(lang);
    });
  });

  document.querySelectorAll('[data-age-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAgeFilter = btn.getAttribute('data-age-filter');
      document.querySelectorAll('[data-age-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const box = document.getElementById('schedule-rows-container');
      if (box) box.innerHTML = renderScheduleRows(lang);
    });
  });

  document.querySelectorAll('[data-pricing-disc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      pricingDiscipline = btn.getAttribute('data-pricing-disc');
      document.querySelectorAll('[data-pricing-disc]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const grid = document.getElementById('pricing-cards-grid');
      if (grid) grid.innerHTML = renderPricingCards(lang);
    });
  });

  document.querySelectorAll('[data-pricing-days]').forEach((btn) => {
    btn.addEventListener('click', () => {
      pricingDays = btn.getAttribute('data-pricing-days');
      document.querySelectorAll('[data-pricing-days]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const grid = document.getElementById('pricing-cards-grid');
      if (grid) grid.innerHTML = renderPricingCards(lang);
    });
  });
}

mountPage({
  pageId: 'programs',
  titles: {
    ar: 'الفئات العمرية والجدول والاشتراكات | وارير كلوب سيهات',
    en: 'Programs, Schedule & Memberships | Warrior Club KSA',
  },
  descriptions: {
    ar: 'أوقات التدريب الأسبوعية للفئات العمرية (5-8، 8-10، 9-17، 18+) وأسعار اشتراكات الفنون القتالية والملاكمة والتدريب الشخصي مع تابي وتمارا في وارير كلوب.',
    en: 'Weekly class timetable by age group (5-8, 8-10, 9-17, 18+) and full Boxing & MMA membership pricing with Tabby and Tamara at Warrior Club Saihat.',
  },
  renderContent: renderPrograms,
  afterRender: bindProgramInteractions,
});
