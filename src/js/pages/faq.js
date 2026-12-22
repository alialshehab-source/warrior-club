import { mountPage, ICONS } from '../shell.js';
import { FAQS } from '../../data/siteData.js';
import { CLUB_CONFIG } from '../../config/integrations.js';

function renderFaq(lang) {
  const isAr = lang === 'ar';

  return `
    <section class="page-hero">
      <div class="container page-hero__inner">
        <div class="eyebrow">${isAr ? 'الأسئلة الشائعة' : 'FREQUENTLY ASKED QUESTIONS'}</div>
        <h1 class="display-xl">${isAr ? 'كل ما تحتاج معرفته قبل الحصة الأولى' : 'Everything You Need to Know Before Round One'}</h1>
        <p>
          ${
            isAr
              ? 'إجابات واضحة ومباشرة حول الفئات العمرية، نظام الـ 3 والـ 6 أيام، تجربة الـ 3 أيام المجانية، تابي وتمارا، والمعدات المطلوبة.'
              : 'Direct answers on age groups, 3-day vs. 6-day plans, the 3-day free trial, Tabby & Tamara installments, and recommended gear.'
          }
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="faq-list">
          ${FAQS.map(
            (item, idx) => `
            <details class="faq-item" ${idx === 0 ? 'open' : ''}>
              <summary>
                <span>${item.q[lang]}</span>
                ${ICONS.plus}
              </summary>
              <div class="faq-item__answer">${item.a[lang]}</div>
            </details>
          `
          ).join('')}
        </div>

        <div class="bnpl-strip" style="margin-top: 56px; max-width: 860px;">
          <div>
            <h2 class="heading-sm">${isAr ? 'لديك سؤال إضافي؟' : 'Still Have a Question?'}</h2>
            <p class="muted" style="margin: 4px 0 0; font-size: 0.92rem;">
              ${isAr ? 'تواصل مباشرة مع فريق وارير كلوب عبر الواتساب أو سجّل اهتمامك لتجربة الـ 3 أيام.' : 'Message our team directly on WhatsApp or register your interest for a 3-day free trial.'}
            </p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 10px;">
            <a class="btn btn--whatsapp btn--sm" href="${CLUB_CONFIG.LINKS.whatsapp}" target="_blank" rel="noopener noreferrer">
              ${ICONS.whatsapp}
              <span>${isAr ? 'راسلنا على واتساب' : 'WhatsApp Us'}</span>
            </a>
            <a class="btn btn--primary btn--sm" href="./register.html">
              ${isAr ? 'سجل اهتمامك' : 'Register Interest'}
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

mountPage({
  pageId: 'faq',
  titles: {
    ar: 'الأسئلة الشائعة | وارير كلوب سيهات',
    en: 'FAQ | Warrior Club KSA',
  },
  descriptions: {
    ar: 'إجابات الأسئلة الشائعة حول نادي وارير كلوب للملاكمة والفنون القتالية المختلطة في سيهات، عرض 3 أيام تجربة، وتابي وتمارا.',
    en: 'Frequently asked questions about Warrior Club Saihat, Boxing & MMA schedules, 3-day free trial, and Tabby & Tamara payments.',
  },
  renderContent: renderFaq,
});
