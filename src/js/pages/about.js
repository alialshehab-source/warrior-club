import { mountPage, ICONS, renderBnplLogos } from '../shell.js';
import { COACHES, MEDIA_GALLERY } from '../../data/siteData.js';
import { CLUB_CONFIG, buildPlanWhatsAppUrl } from '../../config/integrations.js';

function renderAbout(lang) {
  const isAr = lang === 'ar';

  return `
    <section class="page-intro">
      <div class="container page-intro__inner">
        <div class="page-intro__copy">
          <div class="offer-pill" style="margin-bottom: 10px;">
            ${ICONS.mapPin}
            <span>${isAr ? 'وارير كلوب · سيهات، المنطقة الشرقية' : 'Warrior Club · Saihat, Eastern Province'}</span>
          </div>
          <h1 class="display-xl">${isAr ? 'عن النادي والمدربين' : 'About Warrior Club & Coaches'}</h1>
          <p>
            ${
              isAr
                ? 'أكاديمية قتالية مخصصة للرجال والأولاد تجمع الملاكمة والفنون القتالية المختلطة والمصارعة والـ BJJ No-Gi في بيئة تدريبية آمنة ومنظمة.'
                : 'A dedicated combat academy for men and boys uniting Boxing, MMA, Wrestling, and BJJ No-Gi under direct coaching.'
            }
          </p>
        </div>
        <button type="button" class="btn btn--primary" data-open-trial>
          ${ICONS.gift}
          <span>${isAr ? 'احصل على 3 أيام تجربة' : '3-Day Free Trial'}</span>
        </button>
      </div>
    </section>

    <section class="band band--tight">
      <div class="container">
        <div class="hub-overview-grid">
          <div>
            <h2 class="heading-md" style="margin-bottom: 14px;">${isAr ? 'منهجية وارير كلوب' : 'How We Train'}</h2>
            <p class="muted" style="margin: 0 0 18px; font-size: 0.95rem; line-height: 1.75;">
              ${
                isAr
                  ? 'نركز على التدرج الفني الصحيح من الحصة الأولى للمبتدئ والمتقدم، مع فصل تام بين الأشبال والناشئين والكبار لضمان الأمان والانضباط.'
                  : 'We build real fundamentals from round one for beginners and experienced trainees alike, keeping kids, youth, and adult groups cleanly separated.'
              }
            </p>
            <ul class="clean-list">
              <li>
                <span class="clean-list__title" style="display: inline-flex; align-items: center; gap: 8px;">${ICONS.mma.replace('<svg', '<svg style="width:16px;height:16px;color:var(--color-gold);"')} ${isAr ? 'الرياضات' : 'Disciplines'}</span>
                <span class="clean-list__sub">MMA · Boxing · Wrestling · BJJ No-Gi</span>
              </li>
              <li>
                <span class="clean-list__title" style="display: inline-flex; align-items: center; gap: 8px;">${ICONS.calendar.replace('<svg', '<svg style="width:16px;height:16px;color:var(--color-gold);"')} ${isAr ? 'التدريب الجماعي' : 'Group System'}</span>
                <span class="clean-list__sub">${isAr ? '3 أيام مرنة أو 6 أيام / أسبوع' : '3 flexible days or 6 days/week'}</span>
              </li>
              <li>
                <span class="clean-list__title" style="display: inline-flex; align-items: center; gap: 8px;">${ICONS.award.replace('<svg', '<svg style="width:16px;height:16px;color:var(--color-gold);"')} ${isAr ? 'التدريب الشخصي' : 'Personal Training'}</span>
                <span class="clean-list__sub">${isAr ? 'حسب التنسيق مع النادي أو المدرب' : 'By arrangement with club or coach'}</span>
              </li>
              <li>
                <span class="clean-list__title">${isAr ? 'خيارات التقسيط' : 'Installments'}</span>
                <span>${renderBnplLogos('sm')}</span>
              </li>
              <li>
                <span class="clean-list__title">${isAr ? 'الموقع والآراء' : 'Location & Voice'}</span>
                <span class="clean-list__sub">
                  <a class="text-link" href="${CLUB_CONFIG.LINKS.location}" target="_blank" rel="noopener noreferrer">${isAr ? 'خرائط قوقل' : 'Google Maps'}</a>
                  ·
                  <a class="text-link" href="${CLUB_CONFIG.LINKS.memberVoice}" target="_blank" rel="noopener noreferrer">${isAr ? 'صوت المشترك' : 'Member Voice'}</a>
                </span>
              </li>
            </ul>
          </div>

          <div id="coaches">
            <h2 class="heading-md" style="margin-bottom: 14px;">${isAr ? 'المدربون' : 'Head Coaches'}</h2>
            <div class="coach-strip">
              ${COACHES.map(
                (c) => `
                <article class="coach-mini" style="background-color: var(--color-surface-soft);">
                  <div class="coach-mini__head">
                    <h3 class="heading-sm" style="font-size: 1.08rem;">${c.name[lang]}</h3>
                    <span class="coach-mini__role">${c.id === 'raed' ? (isAr ? 'مدرب الفنون القتالية' : 'MMA Coach') : (isAr ? 'مدرب الملاكمة' : 'Boxing Coach')}</span>
                  </div>
                  <p class="muted" style="margin: 0 0 12px; font-size: 0.89rem; line-height: 1.65;">${c.bio[lang]}</p>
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

    <section class="band band--tight band--ruled">
      <div class="container">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px;">
          <h2 class="heading-md">${isAr ? 'صور النادي ومقاطع السوشال ميديا' : 'Club Gallery & Live Reels'}</h2>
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
