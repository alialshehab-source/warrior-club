import { mountPage, ICONS, renderBnplLogos } from '../shell.js';
import { COACHES, SCHEDULE_ITEMS, PRICING_DATA, CLASS_CONTENT } from '../../data/siteData.js';
import { CLUB_CONFIG, buildPlanWhatsAppUrl } from '../../config/integrations.js';

// Page defaults to MMA; flipping the top switch transforms memberships, class content, schedule, and coach to Boxing!
let activeMode = 'mma';

function renderMembershipCarousel(lang) {
  const isAr = lang === 'ar';
  const track = PRICING_DATA[activeMode];

  const tierCards = track.tiers
    .map((tier) => {
      const cardMod =
        tier.id === 'gold'
          ? 'tier-card--gold'
          : tier.id === 'platinum'
            ? 'tier-card--platinum'
            : '';

      const planMsg = isAr
        ? `عضوية ${tier.name.ar} (${tier.duration.ar}) - ${track.label.ar} (3 أيام: ${tier.price3} ر.س / 6 أيام: ${tier.price6} ر.س)`
        : `${tier.name.en} Membership (${tier.duration.en}) - ${track.label.en} (3d: ${tier.price3} SAR / 6d: ${tier.price6} SAR)`;

      return `
        <article class="tier-card ${cardMod}">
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

            <ul class="tier-meta-list" style="margin-top: 14px;">
              <li>${ICONS.check}<span>${isAr ? 'تحديد أيام مسار الـ 3 أيام حسب تفرغك' : 'Pick your 3 days freely each week'}</span></li>
              <li>${ICONS.check}<span>${isAr ? 'متاح التقسيط عبر تابي وتمارا' : 'Tabby & Tamara installments available'}</span></li>
            </ul>
          </div>

          <a class="btn btn--primary btn--full btn--sm" href="${buildPlanWhatsAppUrl({ planTitle: planMsg, lang })}" target="_blank" rel="noopener noreferrer">
            ${ICONS.whatsapp}
            <span>${isAr ? 'اشترك في هذه العضوية' : 'Join This Plan'}</span>
          </a>
        </article>
      `;
    })
    .join('');

  // 5th slide in carousel: Personal Training
  const coach = COACHES.find((c) => c.id === (activeMode === 'mma' ? 'raed' : 'islam'));
  const ptMsg = isAr
    ? `التدريب الشخصي في ${activeMode === 'mma' ? 'الفنون القتالية مع كابتن رائد الجازي' : 'الملاكمة مع كابتن إسلام الأمير'}`
    : `Personal Training in ${activeMode === 'mma' ? 'MMA with Coach Raed Al-Jazi' : 'Boxing with Coach Islam Al-Amir'}`;

  const ptCard = `
    <article class="tier-card" style="background-color: var(--color-surface-soft);">
      <div>
        <div class="tier-card__top">
          <span class="tier-card__name">
            <span class="tier-dot tier-dot--pt"></span>
            <span>${isAr ? 'تدريب شخصي' : 'Personal 1-on-1'}</span>
          </span>
          <span class="tier-popular">${isAr ? 'مخصّص' : 'Custom'}</span>
        </div>
        <div class="subtle" style="font-size: 0.84rem; margin-top: 4px;">${coach.name[lang]}</div>

        <div class="tier-prices" style="margin-top: 16px;">
          <div class="tier-price-row" style="background-color: var(--color-canvas);">
            <span class="tier-price-label">${ICONS.award}<span>${isAr ? 'التفاصيل والجدول' : 'Pricing & Times'}</span></span>
            <strong style="font-size: 0.86rem;">${isAr ? 'حسب التنسيق' : 'By Arrangement'}</strong>
          </div>
        </div>

        <ul class="tier-meta-list" style="margin-top: 14px;">
          <li>${ICONS.check}<span>${isAr ? 'حصص فردية مصممة لهدفك ومستواك' : '1-on-1 sessions tailored to your goals'}</span></li>
          <li>${ICONS.check}<span>${isAr ? 'بالتنسيق المباشر مع النادي أو المدرب' : 'Scheduled directly with club or coach'}</span></li>
        </ul>
      </div>

      <a class="btn btn--outline btn--full btn--sm" href="${buildPlanWhatsAppUrl({ planTitle: ptMsg, lang })}" target="_blank" rel="noopener noreferrer">
        ${ICONS.whatsapp}
        <span>${isAr ? 'نسّق للتدريب الشخصي' : 'Arrange 1-on-1'}</span>
      </a>
    </article>
  `;

  return tierCards + ptCard;
}

function renderDynamicClassSection(lang) {
  const isAr = lang === 'ar';
  const content = CLASS_CONTENT[activeMode];
  const coach = COACHES.find((c) => c.id === content.coachId);
  const modeSchedule = SCHEDULE_ITEMS.filter((s) => s.discipline === activeMode);

  return `
    <div style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; margin-bottom: 22px;">
      <div style="max-width: 680px;">
        <h2 class="heading-lg">${content.heading[lang]}</h2>
        <p class="muted" style="margin: 8px 0 0; font-size: 0.96rem;">${content.sub[lang]}</p>
      </div>
      <span class="offer-pill" style="margin: 0;">
        ${ICONS.clock}
        <span>${content.duration[lang]}</span>
      </span>
    </div>

    <div class="class-showcase">
      <div class="class-steps">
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

      <aside class="class-side-card">
        <div class="class-side-card__img" data-lightbox-src="${content.image}" data-lightbox-title="${content.heading[lang]}" role="button" tabindex="0">
          <img src="${content.image}" alt="${content.heading[lang]}" />
        </div>
        <div class="class-side-card__body">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong style="font-size: 1rem;">${coach.name[lang]}</strong>
            <span class="coach-mini__role">${activeMode === 'mma' ? (isAr ? 'مدرب الفنون القتالية' : 'MMA Head Coach') : (isAr ? 'مدرب الملاكمة' : 'Boxing Head Coach')}</span>
          </div>
          <p class="muted" style="margin: 6px 0 0; font-size: 0.84rem; line-height: 1.55;">${coach.bio[lang]}</p>

          <ul class="mini-schedule">
            ${modeSchedule
              .map(
                (slot) => `
              <li>
                <span class="mini-schedule__slot">
                  ${ICONS.users}
                  <span class="tabular-nums">${slot.age[lang]}</span>
                </span>
                <span class="subtle">${slot.days[lang]}</span>
                <span class="tabular-nums ltr-isolate" style="font-weight: 600;">${isAr ? slot.timeAr : slot.time}</span>
              </li>
            `
              )
              .join('')}
          </ul>

          <div style="margin-top: 14px; display: flex; justify-content: space-between; align-items: center; gap: 10px;">
            <a class="text-link" href="./programs.html">${isAr ? 'الجدول الأسبوعي الكامل' : 'Full Weekly Timetable'}</a>
            <button type="button" class="btn btn--primary btn--sm" data-open-trial>${isAr ? 'جرب الحصة مجاناً' : 'Try Free Class'}</button>
          </div>
        </div>
      </aside>
    </div>
  `;
}

function renderHome(lang) {
  const isAr = lang === 'ar';

  return `
    <!-- 1. FIRST THING ON PAGE: 3-DAY FREE TRIAL OFFER -->
    <section class="trial-hero">
      <div class="container">
        <div class="trial-hero__grid">
          <div>
            <div class="offer-pill">
              ${ICONS.gift}
              <span>${isAr ? 'عرض الزوار الجدد · نادي وارير كلوب سيهات' : 'New Visitor Offer · Warrior Club Saihat'}</span>
            </div>

            <h1 class="display-xl">
              ${isAr ? 'احصل على 3 أيام تجربة مجانية.' : 'Get Your 3-Day Free Trial.'}
            </h1>

            <p class="lead" style="margin-top: 14px;">
              ${
                isAr
                  ? 'جرّب حصص الفنون القتالية المختلطة (MMA) أو الملاكمة في سيهات قبل الاشتراك — بيئة منظمة للرجال والأولاد من عمر 5 حتى +18 سنة.'
                  : 'Experience MMA or Boxing sessions in Saihat before joining — structured men & boys classes from ages 5 through 18+.'
              }
            </p>

            <div class="editorial-hero__actions" style="margin-top: 24px;">
              <button type="button" id="hero-trial-cta" class="btn btn--primary" data-open-trial>
                ${ICONS.gift}
                <span>${isAr ? 'احجز الـ 3 أيام مجاناً الآن' : 'Claim 3 Free Days Now'}</span>
              </button>
              <a class="btn btn--soft" href="#memberships">
                ${isAr ? 'استعرض العضويات' : 'Explore Memberships'}
              </a>
            </div>

            <div class="trial-hero__points">
              <span class="inline-point">${ICONS.users}<span>${isAr ? 'رجال وأولاد فقط (5 – +18)' : 'Men & Boys (5–18+)'}</span></span>
              <span class="inline-point">${ICONS.shield}<span>${isAr ? 'مناسب للمبتدئين والمتقدمين' : 'Beginners Welcome'}</span></span>
              <span class="inline-point">${ICONS.mapPin}<span>${isAr ? 'سيهات · المنطقة الشرقية' : 'Saihat, Eastern Province'}</span></span>
            </div>
          </div>

          <div class="trial-hero__media" data-lightbox-src="./images/hero-arena.jpg" data-lightbox-title="${isAr ? 'صالة نادي وارير كلوب — سيهات' : 'Warrior Club Arena — Saihat'}" role="button" tabindex="0">
            <img src="./images/hero-arena.jpg" alt="${isAr ? 'صالة وارير كلوب سيهات' : 'Warrior Club Arena'}" />
            <span class="stage-chip">${isAr ? 'WARRIOR CLUB · سيهات' : 'WARRIOR CLUB · SAIHAT'}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. RIGHT AFTER OFFER: MMA <-> BOXING SWITCH + HORIZONTAL MEMBERSHIP CAROUSEL + TABBY/TAMARA LOGOS -->
    <section id="memberships" class="band band--tight band--ruled" style="background-color: var(--color-surface-soft);">
      <div class="container">
        <div class="mode-bar">
          <div>
            <h2 class="heading-lg">${isAr ? 'العضويات والاشتراكات' : 'Club Memberships'}</h2>
            <p class="subtle" style="margin: 4px 0 0; font-size: 0.88rem;">
              ${isAr ? 'بدّل بين الفنون القتالية والملاكمة لتحديث العضويات ومحتوى الحصة والأوقات.' : 'Switch between MMA and Boxing to update plans, class breakdown, and schedule.'}
            </p>
          </div>

          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px;">
            <div class="mode-switch" role="tablist" aria-label="${isAr ? 'اختيار الرياضة' : 'Choose Discipline'}">
              <button type="button" id="switch-mma" class="mode-switch__btn ${activeMode === 'mma' ? 'is-active' : ''}" data-mode-switch="mma" role="tab" aria-selected="${activeMode === 'mma'}">
                ${ICONS.mma}
                <span>${isAr ? 'الفنون القتالية (MMA)' : 'MMA'}</span>
              </button>
              <button type="button" id="switch-boxing" class="mode-switch__btn ${activeMode === 'boxing' ? 'is-active' : ''}" data-mode-switch="boxing" role="tab" aria-selected="${activeMode === 'boxing'}">
                ${ICONS.boxing}
                <span>${isAr ? 'الملاكمة' : 'Boxing'}</span>
              </button>
            </div>

            <div class="carousel-controls" aria-label="${isAr ? 'تحريك الكاروسيل' : 'Carousel navigation'}">
              <button type="button" id="carousel-prev" class="carousel-arrow" aria-label="${isAr ? 'السابق' : 'Previous'}">
                ${isAr ? ICONS.chevronRight : ICONS.chevronLeft}
              </button>
              <button type="button" id="carousel-next" class="carousel-arrow" aria-label="${isAr ? 'التالي' : 'Next'}">
                ${isAr ? ICONS.chevronLeft : ICONS.chevronRight}
              </button>
            </div>
          </div>
        </div>

        <div id="membership-carousel" class="tier-carousel" aria-live="polite">
          ${renderMembershipCarousel(lang)}
        </div>

        <!-- Official Styled Tabby & Tamara Logos -->
        <div class="bnpl-bar">
          <div class="bnpl-bar__text">
            ${ICONS.check}
            <span>${isAr ? 'يتوفر نظام الاشتراك بالتقسيط المرن عبر تابي وتمارا:' : 'Flexible installment memberships available via Tabby & Tamara:'}</span>
          </div>
          ${renderBnplLogos('md')}
        </div>
      </div>
    </section>

    <!-- 3. DYNAMIC CLASS BREAKDOWN ("وش نسوي في الحصة؟") WITH ICONS + COACH & SCHEDULE -->
    <section id="class-content" class="band band--tight band--ruled">
      <div class="container" id="dynamic-class-panel">
        ${renderDynamicClassSection(lang)}
      </div>
    </section>

    <!-- 4. COMPACT CLUB GALLERY & PRO SHOP BRIDGE -->
    <section class="band band--tight band--ruled">
      <div class="container">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; margin-bottom: 18px;">
          <h2 class="heading-md">${isAr ? 'أجواء النادي ومعدات التدريب' : 'Inside the Club & Pro Shop'}</h2>
          <div style="display: flex; flex-wrap: wrap; gap: 16px;">
            <a class="text-link" href="./store.html">${isAr ? 'تصفح المنتجات (قلافز وشنكار)' : 'Browse Pro Shop'}</a>
            <a class="text-link" href="${CLUB_CONFIG.LINKS.instagram}" target="_blank" rel="noopener noreferrer">Instagram Reels</a>
            <a class="text-link" href="${CLUB_CONFIG.LINKS.tiktok}" target="_blank" rel="noopener noreferrer">TikTok</a>
          </div>
        </div>

        <div class="photo-rail">
          <div class="photo-rail__tile" data-lightbox-src="./images/boxing-session.jpg" data-lightbox-title="${isAr ? 'الملاكمة — وارير كلوب' : 'Boxing — Warrior Club'}" role="button" tabindex="0">
            <img src="./images/boxing-session.jpg" alt="${isAr ? 'تدريب ملاكمة' : 'Boxing'}" loading="lazy" />
            <span class="stage-chip">${isAr ? 'الملاكمة' : 'Boxing'}</span>
          </div>
          <div class="photo-rail__tile" data-lightbox-src="./images/mma-grappling.jpg" data-lightbox-title="${isAr ? 'MMA والمصارعة والـ BJJ' : 'MMA, Wrestling & BJJ'}" role="button" tabindex="0">
            <img src="./images/mma-grappling.jpg" alt="${isAr ? 'فنون قتالية' : 'MMA'}" loading="lazy" />
            <span class="stage-chip">${isAr ? 'MMA · BJJ' : 'MMA · BJJ'}</span>
          </div>
          <div class="photo-rail__tile" data-lightbox-src="./images/kids-training.jpg" data-lightbox-title="${isAr ? 'برامج الأشبال والناشئين' : 'Kids & Youth Programs'}" role="button" tabindex="0">
            <img src="./images/kids-training.jpg" alt="${isAr ? 'الأشبال والناشئون' : 'Kids & Youth'}" loading="lazy" />
            <span class="stage-chip">${isAr ? 'الأشبال والناشئون' : 'Kids & Youth'}</span>
          </div>
          <a class="photo-rail__tile" href="./store.html" aria-label="${isAr ? 'متجر النادي' : 'Club Shop'}">
            <img src="./images/gear-gloves.jpg" alt="${isAr ? 'منتجات النادي' : 'Club Gear'}" loading="lazy" />
            <span class="stage-chip">${isAr ? 'منتجات النادي ←' : 'Club Shop →'}</span>
          </a>
        </div>
      </div>
    </section>
  `;
}

function bindHomeInteractions(lang) {
  const carousel = document.getElementById('membership-carousel');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  function bindDynamicTriggers() {
    document.querySelectorAll('#dynamic-class-panel [data-open-trial]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const modalBtn = document.getElementById('header-trial-cta');
        if (modalBtn) modalBtn.click();
      });
    });
    document.querySelectorAll('#dynamic-class-panel [data-lightbox-src]').forEach((el) => {
      el.addEventListener('click', () => {
        const img = document.getElementById('lightbox-img');
        const cap = document.getElementById('lightbox-caption');
        const lb = document.getElementById('lightbox-backdrop');
        if (img && lb) {
          img.src = el.getAttribute('data-lightbox-src');
          if (cap) cap.textContent = el.getAttribute('data-lightbox-title') || '';
          lb.classList.add('is-open');
          lb.setAttribute('aria-hidden', 'false');
        }
      });
    });
  }

  // Switch between MMA and Boxing dynamically!
  document.querySelectorAll('[data-mode-switch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMode = btn.getAttribute('data-mode-switch');
      if (nextMode === activeMode) return;
      activeMode = nextMode;

      document.querySelectorAll('[data-mode-switch]').forEach((b) => {
        const isSelected = b.getAttribute('data-mode-switch') === activeMode;
        b.classList.toggle('is-active', isSelected);
        b.setAttribute('aria-selected', String(isSelected));
      });

      const trackEl = document.getElementById('membership-carousel');
      if (trackEl) {
        trackEl.innerHTML = renderMembershipCarousel(lang);
        trackEl.scrollTo({ left: 0, behavior: 'smooth' });
      }

      const classPanel = document.getElementById('dynamic-class-panel');
      if (classPanel) {
        classPanel.innerHTML = renderDynamicClassSection(lang);
        bindDynamicTriggers();
      }
    });
  });

  // Carousel scroll buttons (RTL-aware!)
  if (carousel && prevBtn && nextBtn) {
    const dirFactor = lang === 'ar' ? -1 : 1;
    prevBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: -310 * dirFactor, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: 310 * dirFactor, behavior: 'smooth' });
    });
  }

  bindDynamicTriggers();
}

mountPage({
  pageId: 'home',
  titles: {
    ar: 'نادي وارير كلوب سيهات | احصل على 3 أيام تجربة مجانية في MMA والملاكمة',
    en: 'Warrior Club KSA | 3-Day Free Trial in MMA & Boxing (Saihat)',
  },
  descriptions: {
    ar: 'احصل على 3 أيام تجربة مجانية في نادي وارير كلوب سيهات — عضويات الفنون القتالية والملاكمة مع تابي وتمارا ومحتوى الحصص التفصيلي.',
    en: 'Claim your 3-day free trial at Warrior Club Saihat — MMA & Boxing memberships with Tabby & Tamara and structured class programs.',
  },
  renderContent: renderHome,
  afterRender: bindHomeInteractions,
});
