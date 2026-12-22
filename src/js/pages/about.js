import { mountPage } from '../shell.js';
import { COACHES, MEDIA_GALLERY } from '../../data/siteData.js';
import { CLUB_CONFIG, buildPlanWhatsAppUrl } from '../../config/integrations.js';

function renderAbout(lang) {
  const isAr = lang === 'ar';

  return `
    <section class="page-intro">
      <div class="container page-intro__inner">
        <div class="page-intro__copy">
          <div class="meta-line" style="margin-bottom: 8px;">
            <span class="gold-dot"></span>
            <span>${isAr ? 'وارير كلوب · سيهات، المنطقة الشرقية' : 'Warrior Club · Saihat, Eastern Province'}</span>
          </div>
          <h1 class="display-xl">${isAr ? 'عن النادي والمدربين' : 'About Warrior Club & Coaches'}</h1>
          <p>
            ${
              isAr
                ? 'أكاديمية قتالية مخصصة للرجال والأولاد تجمع بين الملاكمة والفنون القتالية المختلطة والمصارعة والجوجيتسو (BJJ No-Gi) في بيئة منظمة بإشراف فني مباشر.'
                : 'A dedicated combat sports academy for men and boys uniting Boxing, MMA, Wrestling, and BJJ No-Gi under direct specialist coaching.'
            }
          </p>
        </div>
        <a class="btn btn--primary" href="./register.html">${isAr ? 'سجل لتجربة 3 أيام' : 'Book 3-Day Trial'}</a>
      </div>
    </section>

    <!-- CONSOLIDATED STORY + COACHES -->
    <section class="band band--tight">
      <div class="container">
        <div class="hub-overview-grid">
          <div>
            <h2 class="heading-md" style="margin-bottom: 14px;">${isAr ? 'منهجية وارير كلوب' : 'How We Train'}</h2>
            <p class="muted" style="margin: 0 0 20px; font-size: 0.96rem; line-height: 1.75;">
              ${
                isAr
                  ? 'نركز على التدرج الفني الصحيح من الحصة الأولى لكل متدرب سواء كان مبتدئاً أو متقدماً، مع فصل تام بين فئات الأشبال والناشئين والكبار لضمان الأمان والانضباط.'
                  : 'We focus on structured fundamentals from day one for both beginners and experienced trainees, keeping kids, youth, and adult groups strictly age-separated for safety and real progress.'
              }
            </p>
            <ul class="clean-list">
              <li>
                <span class="clean-list__title">${isAr ? 'الرياضات' : 'Disciplines'}</span>
                <span class="clean-list__sub">MMA · Boxing · Wrestling · BJJ No-Gi</span>
              </li>
              <li>
                <span class="clean-list__title">${isAr ? 'التدريب الجماعي' : 'Group Training'}</span>
                <span class="clean-list__sub">${isAr ? '3 أيام مرنة حسب تفرغك أو 6 أيام / أسبوع' : '3 flexible days or 6 days/week'}</span>
              </li>
              <li>
                <span class="clean-list__title">${isAr ? 'التدريب الشخصي' : 'Personal Training'}</span>
                <span class="clean-list__sub">${isAr ? 'حسب التنسيق مع النادي أو المدرب' : 'By arrangement with club or coach'}</span>
              </li>
              <li>
                <span class="clean-list__title">${isAr ? 'الدفع والتقسيط' : 'Installments'}</span>
                <span class="clean-list__sub">${isAr ? 'متاح الاشتراك عبر تابي وتمارا' : 'Tabby & Tamara available'}</span>
              </li>
              <li>
                <span class="clean-list__title">${isAr ? 'الموقع والآراء' : 'Location & Feedback'}</span>
                <span class="clean-list__sub">
                  <a class="text-link" href="${CLUB_CONFIG.LINKS.location}" target="_blank" rel="noopener noreferrer">${isAr ? 'خرائط قوقل' : 'Google Maps'}</a>
                  ·
                  <a class="text-link" href="${CLUB_CONFIG.LINKS.memberVoice}" target="_blank" rel="noopener noreferrer">${isAr ? 'صوت المشترك' : 'Member Voice'}</a>
                </span>
              </li>
            </ul>
          </div>

          <div id="coaches">
            <h2 class="heading-md" style="margin-bottom: 14px;">${isAr ? 'الكادر التدريبي' : 'Head Coaches'}</h2>
            <div class="coach-strip">
              ${COACHES.map(
                (c) => `
                <article class="coach-mini" style="background-color: var(--color-surface-soft);">
                  <div class="coach-mini__head">
                    <h3 class="heading-sm" style="font-size: 1.08rem;">${c.name[lang]}</h3>
                    <span class="coach-mini__role">${c.id === 'raed' ? (isAr ? 'الفنون القتالية' : 'MMA') : (isAr ? 'الملاكمة' : 'Boxing')}</span>
                  </div>
                  <p class="muted" style="margin: 0 0 12px; font-size: 0.9rem; line-height: 1.65;">${c.bio[lang]}</p>
                  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding-top: 10px; border-top: 1px solid var(--color-hairline); font-size: 0.82rem;">
                    <span class="subtle">${c.groups[lang]}</span>
                    <a class="text-link" href="${buildPlanWhatsAppUrl({
                      planTitle: isAr ? `التدريب الشخصي مع ${c.name.ar}` : `Personal Training with ${c.name.en}`,
                      lang,
                    })}" target="_blank" rel="noopener noreferrer">${isAr ? 'تنسيق تدريب شخصي' : 'Personal Training'}</a>
                  </div>
                </article>
              `
              ).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- COMPACT GALLERY + REELS LINKS -->
    <section class="band band--tight band--ruled">
      <div class="container">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 24px;">
          <h2 class="heading-md">${isAr ? 'صور النادي ومقاطع التدريب' : 'Club Gallery & Live Reels'}</h2>
          <div style="display: flex; flex-wrap: wrap; gap: 14px;">
            <a class="text-link" href="${CLUB_CONFIG.LINKS.instagram}" target="_blank" rel="noopener noreferrer">Instagram Reels</a>
            <a class="text-link" href="${CLUB_CONFIG.LINKS.tiktok}" target="_blank" rel="noopener noreferrer">TikTok Videos</a>
            <a class="text-link" href="${CLUB_CONFIG.LINKS.snapchat}" target="_blank" rel="noopener noreferrer">Snapchat</a>
          </div>
        </div>

        <div class="grid-3">
          ${MEDIA_GALLERY.map(
            (m) => `
            <figure style="margin: 0; cursor: pointer;" data-lightbox-src="${m.image}" data-lightbox-title="${m.title[lang]}" role="button" tabindex="0">
              <div class="product-item__img">
                <img src="${m.image}" alt="${m.title[lang]}" loading="lazy" />
              </div>
              <figcaption style="margin-top: 8px; font-size: 0.86rem; font-weight: 500; color: var(--color-ink-muted);">${m.title[lang]}</figcaption>
            </figure>
          `
          ).join('')}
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
    ar: 'تعرف على نادي وارير كلوب سيهات ومنهجية التدريب والكابتن رائد الجازي والكابتن إسلام الأمير.',
    en: 'Learn about Warrior Club Saihat, our training system, and head coaches Raed Al-Jazi and Islam Al-Amir.',
  },
  renderContent: renderAbout,
});
