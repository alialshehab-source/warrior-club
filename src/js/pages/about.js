import { mountPage, ICONS } from '../shell.js';
import { COACHES, DISCIPLINES, MEDIA_GALLERY } from '../../data/siteData.js';
import { CLUB_CONFIG, buildPlanWhatsAppUrl } from '../../config/integrations.js';

function renderAbout(lang) {
  const isAr = lang === 'ar';

  return `
    <section class="page-hero">
      <div class="container page-hero__inner">
        <div class="eyebrow">${isAr ? 'تعرف على وارير كلوب' : 'ABOUT WARRIOR CLUB'}</div>
        <h1 class="display-xl">${isAr ? 'أكاديمية قتالية مبنية على الانضباط والاحترافية' : 'A Combat Academy Built on Structure & Respect'}</h1>
        <p>
          ${
            isAr
              ? 'في قلب مدينة سيهات بالمنطقة الشرقية، أسّسنا نادي وارير كلوب ليكون بيئة تدريبية متكاملة للرجال والأولاد تجمع بين أصالة فنون القتال، سلامة التدرج البدني، والإشراف الفني المباشر.'
              : 'Located in Saihat, Eastern Province, Warrior Club is a purpose-built combat academy for men and boys uniting real martial arts discipline, progressive conditioning, and direct specialist coaching.'
          }
        </p>
      </div>
    </section>

    <!-- TRAINING SYSTEM & PHILOSOPHY -->
    <section class="section">
      <div class="container">
        <div class="split-feature">
          <div class="split-feature__media">
            <img src="./images/mma-grappling.jpg" alt="${isAr ? 'التدريب القتالي في وارير كلوب' : 'Martial arts training at Warrior Club'}" />
          </div>
          <div>
            <div class="eyebrow">${isAr ? 'منهجية التدريب' : 'OUR METHODOLOGY'}</div>
            <h2 class="display-lg">${isAr ? 'نظام تدريب جماعي مرن + تدريب شخصي مخصص' : 'Flexible Group Training + Dedicated 1-on-1 Coaching'}</h2>
            <p class="muted" style="margin: 16px 0 0; line-height: 1.75;">
              ${
                isAr
                  ? 'نؤمن أن التطور القتالي الحقيقي يأتي من الاستمرارية لا العشوائية. لذلك صمّمنا مسارين واضحين للتدريب الجماعي (3 أيام مرنة يحددها المتدرب حسب تفرغه، أو 6 أيام أسبوعياً للتطور المكثف)، بالإضافة إلى مسار التدريب الشخصي الفردي بالتنسيق المباشر مع النادي أو المدرب.'
                  : 'True martial arts progression comes from consistent, structured reps. Our group system offers two tracks — a flexible 3-day/week schedule chosen by the trainee or a 6-day intensive track — complemented by bespoke 1-on-1 Personal Training.'
              }
            </p>
            <ul class="rule-list">
              <li>
                <span class="rule-list__key">${isAr ? 'الفئة المستهدفة' : 'Membership Scope'}</span>
                <span class="rule-list__val">${isAr ? 'رجال وأولاد فقط (من عمر 5 سنوات حتى 18+)' : 'Men & Boys Only (Ages 5 through 18+)'}</span>
              </li>
              <li>
                <span class="rule-list__key">${isAr ? 'الرياضات المعتمدة' : 'Core Disciplines'}</span>
                <span class="rule-list__val">MMA · Boxing · Wrestling · BJJ No-Gi</span>
              </li>
              <li>
                <span class="rule-list__key">${isAr ? 'التدريب الشخصي' : 'Personal Training'}</span>
                <span class="rule-list__val">${isAr ? 'متاح حسب التنسيق مع النادي أو المدرب' : 'Available by arrangement with club or coach'}</span>
              </li>
              <li>
                <span class="rule-list__key">${isAr ? 'خيارات الدفع' : 'Payment Flexibility'}</span>
                <span class="rule-list__val">${isAr ? 'الدفع الكامل أو التقسيط عبر تابي وتمارا' : 'Full payment or Tabby & Tamara installments'}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- MEET THE COACHES -->
    <section id="coaches" class="section section--alt">
      <div class="container">
        <div class="section-header">
          <div class="section-header__copy">
            <div class="eyebrow">${isAr ? 'المدربون' : 'OUR COACHES'}</div>
            <h2 class="display-lg">${isAr ? 'الكادر الفني المشرف على الحصص' : 'Meet Your Head Coaches'}</h2>
            <p>
              ${
                isAr
                  ? 'يشرف على برامج النادي مدربان متخصصان في مسارين واضحين لضمان أعلى جودة فنية ومتابعة دقيقة لكل متدرب.'
                  : 'Two dedicated head coaches lead our Martial Arts and Boxing pillars, ensuring focused instruction and personal attention on the mats.'
              }
            </p>
          </div>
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
              <p class="muted" style="margin: 0; line-height: 1.75;">${c.bio[lang]}</p>
              <div class="coach-card__tags">
                ${c.specialties[lang].map((s) => `<span class="spec-chip">${s}</span>`).join('')}
              </div>
              <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding-top: 16px; border-top: 1px solid var(--color-hairline);">
                <span class="subtle" style="font-size: 0.85rem;">${c.groups[lang]}</span>
                <a class="btn btn--secondary btn--sm" href="${buildPlanWhatsAppUrl({
                  planTitle: isAr ? `التدريب الشخصي مع ${c.name.ar}` : `Personal Training with ${c.name.en}`,
                  lang,
                })}" target="_blank" rel="noopener noreferrer">
                  ${isAr ? 'تنسيق تدريب شخصي' : 'Inquire Personal Training'}
                </a>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- DISCIPLINES BREAKDOWN -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-header__copy">
            <div class="eyebrow">${isAr ? 'الرياضات والمرافق' : 'DISCIPLINES & FACILITY'}</div>
            <h2 class="display-lg">${isAr ? 'ماذا ستتعلم داخل صالة وارير كلوب؟' : 'What You Train Inside Warrior Club'}</h2>
          </div>
        </div>
        <div class="grid-2">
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

    <!-- PHOTOS & VIDEOS SHOWCASE + LOCATION & MEMBER VOICE -->
    <section class="section section--alt">
      <div class="container">
        <div class="section-header">
          <div class="section-header__copy">
            <div class="eyebrow">${isAr ? 'معرض الصور والفيديو' : 'PHOTOS & VIDEO REELS'}</div>
            <h2 class="display-lg">${isAr ? 'لقطات من النادي ومقاطع السوشال ميديا' : 'Club Gallery & Live Social Footage'}</h2>
            <p>
              ${
                isAr
                  ? 'تابع التدريبات اليومية واللقطات الحية للبطولات والحصص على حسابات النادي الرسمية، وتصفح صور المرافق أدناه.'
                  : 'Explore our training spaces below and watch real daily footage and drills on our official Instagram and TikTok channels.'
              }
            </p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 10px;">
            <a class="btn btn--primary btn--sm" href="${CLUB_CONFIG.LINKS.instagram}" target="_blank" rel="noopener noreferrer">${ICONS.external} <span>Instagram</span></a>
            <a class="btn btn--secondary btn--sm" href="${CLUB_CONFIG.LINKS.tiktok}" target="_blank" rel="noopener noreferrer">${ICONS.external} <span>TikTok</span></a>
            <a class="btn btn--ghost btn--sm" href="${CLUB_CONFIG.LINKS.snapchat}" target="_blank" rel="noopener noreferrer">${ICONS.external} <span>Snapchat</span></a>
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

        <div class="bnpl-strip" style="margin-top: 40px;">
          <div>
            <h3 class="heading-sm">${isAr ? 'موقعنا في سيهات + صوت المشترك' : 'Visit Us in Saihat + Member Voice'}</h3>
            <p class="muted" style="margin: 4px 0 0; font-size: 0.92rem;">
              ${isAr ? 'زُرنا مباشرة عبر خرائط قوقل أو شاركنا اقتراحك عبر نموذج «صوت المشترك» الرسمي.' : 'Navigate directly via Google Maps or share feedback anytime through our official Member Voice form.'}
            </p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 10px;">
            <a class="btn btn--secondary btn--sm" href="${CLUB_CONFIG.LINKS.location}" target="_blank" rel="noopener noreferrer">
              ${ICONS.mapPin}
              <span>${isAr ? 'موقع النادي (Google Maps)' : 'Club Location (Maps)'}</span>
            </a>
            <a class="btn btn--ghost btn--sm" href="${CLUB_CONFIG.LINKS.memberVoice}" target="_blank" rel="noopener noreferrer">
              ${ICONS.external}
              <span>${isAr ? 'صوت المشترك' : 'Member Voice'}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

mountPage({
  pageId: 'about',
  titles: {
    ar: 'عن النادي والمدربين | وارير كلوب سيهات',
    en: 'About & Coaches | Warrior Club KSA',
  },
  descriptions: {
    ar: 'تعرف على نادي وارير كلوب في سيهات، منهجية التدريب الجماعي والشخصي، والكابتن رائد الجازي والكابتن إسلام الأمير.',
    en: 'Learn about Warrior Club in Saihat, our group and personal training systems, and head coaches Raed Al-Jazi and Islam Al-Amir.',
  },
  renderContent: renderAbout,
});
