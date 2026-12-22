import { mountPage, ICONS } from '../shell.js';
import { DISCIPLINES, COACHES, MEDIA_GALLERY, PRICING_DATA } from '../../data/siteData.js';
import { CLUB_CONFIG } from '../../config/integrations.js';

function renderHome(lang) {
  const isAr = lang === 'ar';

  return `
    <!-- HERO -->
    <section class="hero">
      <div class="hero__media">
        <img src="./images/hero-arena.jpg" alt="${isAr ? 'صالة نادي وارير كلوب للملاكمة والفنون القتالية في سيهات' : 'Warrior Club Boxing and MMA Arena in Saihat'}" />
      </div>
      <div class="hero__scrim"></div>

      <div class="container hero__content">
        <div class="hero__grid">
          <div>
            <div class="eyebrow">${isAr ? 'سيهات · المنطقة الشرقية · رجال وأولاد فقط' : 'SAIHAT · EASTERN PROVINCE · MEN & BOYS ONLY'}</div>
            <h1 class="display-xl">
              ${
                isAr
                  ? 'انضباط المقاتل يبدأ من الحصة الأولى.'
                  : 'FORGE REAL DISCIPLINE FROM ROUND ONE.'
              }
            </h1>
            <p class="hero__lead">
              ${
                isAr
                  ? 'نادي وارير كلوب يجمع الملاكمة، الفنون القتالية المختلطة (MMA)، المصارعة، والجوجيتسو (BJJ No-Gi) في منهج تدريبي منظم للكبار والناشئين والأطفال بإشراف مدربين متخصصين.'
                  : 'Warrior Club brings Boxing, Mixed Martial Arts (MMA), Wrestling, and BJJ No-Gi together under one disciplined roof in Saihat — with dedicated Men, Youth, and Kids programs.'
              }
            </p>
            <div class="hero__cta-row">
              <button type="button" class="btn btn--primary" data-open-trial>
                ${isAr ? 'احصل على 3 أيام تجربة مجاناً' : 'Claim 3-Day Free Trial'}
              </button>
              <a class="btn btn--secondary" href="./programs.html">
                ${isAr ? 'استعرض الجدول والاشتراكات' : 'View Schedule & Pricing'}
              </a>
            </div>
          </div>

          <div class="hero__meta-strip" aria-label="${isAr ? 'ملخص النادي' : 'Club Highlights'}">
            <div class="hero__meta-cell">
              <span class="hero__meta-val tabular-nums">4</span>
              <span class="hero__meta-label">${isAr ? 'رياضات قتالية: MMA · ملاكمة · مصارعة · BJJ' : 'Disciplines: MMA · Boxing · Wrestling · BJJ'}</span>
            </div>
            <div class="hero__meta-cell">
              <span class="hero__meta-val tabular-nums">5 – 18+</span>
              <span class="hero__meta-label">${isAr ? 'فئات عمرية مفصولة للأولاد والرجال' : 'Age-separated classes for boys & men'}</span>
            </div>
            <div class="hero__meta-cell">
              <span class="hero__meta-val tabular-nums">${isAr ? '3 أيام' : '3 DAYS'}</span>
              <span class="hero__meta-label">${isAr ? 'تجربة مجانية للزوار الجدد + تابي وتمارا' : 'Free trial available + Tabby & Tamara'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FOUR DISCIPLINES -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-header__copy">
            <div class="eyebrow">${isAr ? 'برامجنا القتالية' : 'COMBAT DISCIPLINES'}</div>
            <h2 class="display-lg">${isAr ? 'أربع ركائز لبناء القوة والمهارة والثقة' : 'Four Disciplines Built on Real Technique'}</h2>
            <p>
              ${
                isAr
                  ? 'كل حصة مبنية على تدرج واضح يناسب المبتدئين والمتقدمين مع فصل دقيق بين الفئات العمرية.'
                  : 'Every session follows a clear technical progression built for both complete beginners and experienced trainees.'
              }
            </p>
          </div>
          <a class="btn btn--ghost" href="./programs.html">${isAr ? 'تصفح أوقات الحصص' : 'Full Weekly Timetable'}</a>
        </div>

        <div class="grid-4">
          ${DISCIPLINES.map(
            (d) => `
            <article class="card">
              <div class="card__media">
                <img src="${d.image}" alt="${d.title[lang]}" loading="lazy" />
              </div>
              <div class="card__body">
                <span class="card__tag">${d.tag[lang]}</span>
                <h3 class="heading-sm">${d.title[lang]}</h3>
                <p class="card__desc">${d.desc[lang]}</p>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- TRAINING SYSTEM + PERSONAL TRAINING -->
    <section class="section section--alt">
      <div class="container">
        <div class="split-feature">
          <div>
            <div class="eyebrow">${isAr ? 'نظام التدريب' : 'TRAINING ARCHITECTURE'}</div>
            <h2 class="display-lg">${isAr ? 'مرونة تناسب جدولك، وصرامة تصنع الفرق' : 'Structured Group Tracks & 1-on-1 Coaching'}</h2>
            <p class="muted" style="margin: 16px 0 0; line-height: 1.7;">
              ${
                isAr
                  ? 'نقدم نظامين مرنين للتدريب الجماعي بالإضافة إلى حصص التدريب الشخصي الفردي، لتصل إلى هدفك سواءً كان اللياقة القتالية أو الدفاع عن النفس أو الاحتراف.'
                  : 'Choose between two structured group schedules or private 1-on-1 coaching tailored directly to your goals — from conditioning and self-defense to fight readiness.'
              }
            </p>

            <ul class="rule-list">
              <li>
                <span class="rule-list__key">${isAr ? 'مسار 3 أيام أسبوعياً (مرن)' : '3 Days / Week (Flexible)'}</span>
                <span class="rule-list__val">${isAr ? 'يحدد المتدرب أيامه حسب تفرغه (السبت – الخميس)' : 'Trainee chooses their 3 days (Sat – Thu)'}</span>
              </li>
              <li>
                <span class="rule-list__key">${isAr ? 'مسار 6 أيام أسبوعياً (مكثف)' : '6 Days / Week (Intensive)'}</span>
                <span class="rule-list__val">${isAr ? 'حضور كامل من السبت إلى الخميس لتطور متسارع' : 'Full Saturday–Thursday access for rapid mastery'}</span>
              </li>
              <li>
                <span class="rule-list__key">${isAr ? 'التدريب الشخصي (Personal Training)' : 'Personal Training (1-on-1)'}</span>
                <span class="rule-list__val">${isAr ? 'حسب التنسيق المباشر مع النادي أو المدرب' : 'Scheduled directly with the club or coach'}</span>
              </li>
              <li>
                <span class="rule-list__key">${isAr ? 'خيارات الدفع والاشتراك' : 'Flexible Payments'}</span>
                <span class="rule-list__val">${isAr ? 'متوفر الاشتراك عبر تابي (Tabby) وتمارا (Tamara)' : 'Tabby & Tamara installments available'}</span>
              </li>
            </ul>

            <div style="margin-top: 28px; display: flex; flex-wrap: wrap; gap: 12px;">
              <a class="btn btn--primary" href="./programs.html#memberships">${isAr ? 'عرض جميع الباقات والأسعار' : 'Explore All Memberships'}</a>
              <a class="btn btn--ghost" href="./register.html">${isAr ? 'سجل اهتمامك الآن' : 'Register Interest'}</a>
            </div>
          </div>

          <div class="split-feature__media">
            <img src="./images/personal-training.jpg" alt="${isAr ? 'التدريب الشخصي في وارير كلوب' : 'Personal training session at Warrior Club'}" loading="lazy" />
          </div>
        </div>
      </div>
    </section>

    <!-- COACHES SPOTLIGHT -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-header__copy">
            <div class="eyebrow">${isAr ? 'الكادر التدريبي' : 'HEAD COACHES'}</div>
            <h2 class="display-lg">${isAr ? 'تدرّب على أيدي متخصصين في الميدان' : 'Led by Dedicated Combat Specialists'}</h2>
            <p>
              ${
                isAr
                  ? 'قيادة فنية مباشرة تضمن سلامة الأداء وتطور المستوى الفني لكل فئة عمرية.'
                  : 'Hands-on coaching built on fundamentals, safety, and measurable progress across every age group.'
              }
            </p>
          </div>
          <a class="btn btn--ghost" href="./about.html#coaches">${isAr ? 'المزيد عن النادي والمدربين' : 'About Club & Coaches'}</a>
        </div>

        <div class="grid-2">
          ${COACHES.map(
            (c) => `
            <article class="coach-card">
              <div class="coach-card__top">
                <div>
                  <h3 class="heading-md">${c.name[lang]}</h3>
                  <div class="coach-card__role">${c.role[lang]}</div>
                </div>
                <div class="coach-card__monogram" aria-hidden="true">${c.initials[lang]}</div>
              </div>
              <p class="muted" style="margin: 0; font-size: 0.94rem; line-height: 1.7;">${c.bio[lang]}</p>
              <div class="coach-card__tags">
                ${c.specialties[lang].map((s) => `<span class="spec-chip">${s}</span>`).join('')}
              </div>
              <div class="subtle" style="font-size: 0.84rem; padding-top: 12px; border-top: 1px solid var(--color-hairline);">
                ${isAr ? 'الفئات:' : 'Age Groups:'} <strong style="color: var(--color-ink);">${c.groups[lang]}</strong>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- QUICK PRICING SNAPSHOT + TAMARA & TABBY -->
    <section class="section section--alt">
      <div class="container">
        <div class="section-header">
          <div class="section-header__copy">
            <div class="eyebrow">${isAr ? 'الاشتراكات والباقات' : 'MEMBERSHIPS'}</div>
            <h2 class="display-lg">${isAr ? 'باقات واضحة للملاكمة والفنون القتالية' : 'Transparent Plans for Boxing & MMA'}</h2>
            <p>
              ${
                isAr
                  ? 'تبدأ اشتراكات الملاكمة من 400 ر.س شهرياً والفنون القتالية من 420 ر.س شهرياً، مع توفر الاشتراك عبر تابي وتمارا.'
                  : 'Boxing memberships start at 400 SAR/month and Martial Arts at 420 SAR/month, with Tabby and Tamara installment options available.'
              }
            </p>
          </div>
          <a class="btn btn--primary" href="./programs.html#memberships">${isAr ? 'جدول الأسعار الكامل' : 'Full Pricing Matrix'}</a>
        </div>

        <div class="grid-4">
          ${PRICING_DATA.mma.tiers
            .map(
              (tier) => `
            <div class="pricing-card ${tier.featured ? 'pricing-card--featured' : ''}">
              <div class="pricing-card__head">
                <div class="pricing-card__tier">
                  <h3 class="heading-sm">${tier.name[lang]}</h3>
                  ${tier.badge ? `<span class="pricing-card__badge">${tier.badge[lang]}</span>` : ''}
                </div>
                <div class="pricing-card__duration">${tier.duration[lang]}</div>
                <div class="pricing-card__price">
                  <span class="pricing-card__amount tabular-nums">${tier.price3.toLocaleString('en-US')}</span>
                  <span class="pricing-card__currency">${isAr ? 'ر.س' : 'SAR'}</span>
                </div>
                <div class="subtle" style="font-size: 0.8rem; margin-top: 6px;">
                  ${isAr ? 'فنون قتالية (3 أيام/أسبوع) · 6 أيام: ' : 'MMA (3d/wk) · 6d/wk: '}
                  <strong class="tabular-nums" style="color: var(--color-ink);">${tier.price6.toLocaleString('en-US')} ${isAr ? 'ر.س' : 'SAR'}</strong>
                </div>
              </div>
              <a class="btn ${tier.featured ? 'btn--primary' : 'btn--secondary'} btn--full btn--sm" href="./programs.html#memberships">
                ${isAr ? 'قارن مع الملاكمة' : 'Compare Boxing & MMA'}
              </a>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="bnpl-strip">
          <div>
            <h3 class="heading-sm">${isAr ? 'يتوفر نظام الاشتراك عبر تمارا وتابي' : 'Pay Flexibly with Tamara & Tabby'}</h3>
            <p class="muted" style="margin: 4px 0 0; font-size: 0.9rem;">
              ${isAr ? 'اختر الباقة الأنسب لك وقسّط اشتراكك بسهولة عبر تمارا وتابي.' : 'Subscribe to any Warrior Club plan with Tamara or Tabby installment options.'}
            </p>
          </div>
          <div class="bnpl-badges">
            <span class="bnpl-pill bnpl-pill--tabby">Tabby · تابي</span>
            <span class="bnpl-pill bnpl-pill--tamara">Tamara · تمارا</span>
          </div>
        </div>
      </div>
    </section>

    <!-- MEDIA GALLERY & SOCIAL REELS -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-header__copy">
            <div class="eyebrow">${isAr ? 'من أجواء النادي' : 'INSIDE THE ARENA'}</div>
            <h2 class="display-lg">${isAr ? 'صور ومقاطع التدريب ومرافق النادي' : 'Training Footage, Facility & Reels'}</h2>
            <p>
              ${
                isAr
                  ? 'اضغط على أي صورة للتكبير، أو شاهد مقاطع التدريب الحية اليومية على إنستغرام وتيك توك النادي.'
                  : 'Tap any visual to expand, or watch daily live sparring and class reels directly on our Instagram and TikTok.'
              }
            </p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 10px;">
            <a class="btn btn--secondary btn--sm" href="${CLUB_CONFIG.LINKS.instagram}" target="_blank" rel="noopener noreferrer">
              ${ICONS.external}
              <span>${isAr ? 'مقاطع إنستغرام' : 'Instagram Reels'}</span>
            </a>
            <a class="btn btn--ghost btn--sm" href="${CLUB_CONFIG.LINKS.tiktok}" target="_blank" rel="noopener noreferrer">
              ${ICONS.external}
              <span>${isAr ? 'فيديوهات تيك توك' : 'TikTok Videos'}</span>
            </a>
          </div>
        </div>

        <div class="media-grid">
          ${MEDIA_GALLERY.map(
            (item) => `
            <figure class="media-tile" style="margin: 0;" data-lightbox-src="${item.image}" data-lightbox-title="${item.title[lang]}" tabindex="0" role="button">
              <img src="${item.image}" alt="${item.title[lang]}" loading="lazy" />
              <figcaption class="media-tile__caption">
                <span class="media-tile__title">${item.title[lang]}</span>
                <span class="media-tile__badge">${item.tag[lang]}</span>
              </figcaption>
            </figure>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- FINAL CONVERSION BAND -->
    <section class="section section--alt">
      <div class="container">
        <div class="form-panel" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 28px; border-color: var(--color-hairline-strong);">
          <div style="max-width: 640px;">
            <div class="eyebrow">${isAr ? 'ابدأ تجربتك الآن' : 'START YOUR JOURNEY'}</div>
            <h2 class="display-lg" style="margin-bottom: 10px;">${isAr ? 'جاهز تجرب 3 أيام مجاناً في وارير كلوب؟' : 'Ready for Your 3-Day Free Trial?'}</h2>
            <p class="muted" style="margin: 0; font-size: 0.98rem;">
              ${
                isAr
                  ? 'سجّل بياناتك خلال أقل من دقيقة وسنتواصل معك مباشرة على واتساب لتحديد أول حصة تناسب عمرك ومستواك.'
                  : 'Register in under a minute and connect immediately on WhatsApp to book your first session.'
              }
            </p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 12px;">
            <a class="btn btn--primary" href="./register.html">${isAr ? 'سجل اهتمامك الآن' : 'Register Interest'}</a>
            <a class="btn btn--whatsapp" href="${CLUB_CONFIG.LINKS.whatsapp}" target="_blank" rel="noopener noreferrer">
              ${ICONS.whatsapp}
              <span>${isAr ? 'واتساب النادي' : 'WhatsApp Club'}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

mountPage({
  pageId: 'home',
  titles: {
    ar: 'نادي وارير كلوب سيهات | ملاكمة وفنون قتالية مختلطة (MMA)',
    en: 'Warrior Club KSA | Boxing, MMA, Wrestling & BJJ in Saihat',
  },
  descriptions: {
    ar: 'نادي وارير كلوب في سيهات بالمنطقة الشرقية لتدريب الملاكمة والفنون القتالية المختلطة والمصارعة والجوجيتسو للرجال والأولاد، مع 3 أيام تجربة مجانية واشتراكات تابي وتمارا.',
    en: 'Warrior Club in Saihat, Eastern Province — Boxing, MMA, Wrestling, and BJJ No-Gi academy for men and boys with a 3-day free trial and Tabby/Tamara installments.',
  },
  renderContent: renderHome,
});
