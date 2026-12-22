import { mountPage, ICONS } from '../shell.js';
import { FAQS } from '../../data/siteData.js';
import { CLUB_CONFIG } from '../../config/integrations.js';

function renderFaq(lang) {
  const isAr = lang === 'ar';

  return `
    <section class="page-intro">
      <div class="container page-intro__inner">
        <div class="page-intro__copy">
          <h1 class="display-xl">${isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}</h1>
          <p>${isAr ? 'إجابات مختصرة وواضحة قبل الحصة الأولى.' : 'Direct answers before your first session.'}</p>
        </div>
        <a class="btn btn--whatsapp btn--sm" href="${CLUB_CONFIG.LINKS.whatsapp}" target="_blank" rel="noopener noreferrer">
          ${ICONS.whatsapp}
          <span>${isAr ? 'اسألنا على واتساب' : 'Ask on WhatsApp'}</span>
        </a>
      </div>
    </section>

    <section class="band band--tight">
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
    ar: 'إجابات الأسئلة الشائعة حول نادي وارير كلوب سيهات.',
    en: 'Frequently asked questions about Warrior Club Saihat.',
  },
  renderContent: renderFaq,
});
