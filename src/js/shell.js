import { getLang, toggleLang, onLangChange } from './i18n.js';
import { CLUB_CONFIG, submitLead, buildTrialWhatsAppUrl } from '../config/integrations.js';

export const ICONS = {
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  plus: `<svg class="faq-item__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.78 1.21 5.46 0 9.91-4.45 9.91-9.91C21.94 6.45 17.5 2 12.04 2zm5.77 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.14-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.39-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .9 2.15.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.77 1.27 1.66 2.06 1.14 1.02 2.11 1.34 2.41 1.49.29.15.46.12.64-.07.17-.2.74-.86.94-1.16.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z"/></svg>`,
};

const NAV_ITEMS = [
  { id: 'home', href: './index.html', label: { ar: 'الرئيسية', en: 'Home' } },
  { id: 'about', href: './about.html', label: { ar: 'عن النادي', en: 'About' } },
  { id: 'programs', href: './programs.html', label: { ar: 'الجدول والأسعار', en: 'Schedule & Pricing' } },
  { id: 'store', href: './store.html', label: { ar: 'المنتجات', en: 'Shop' } },
  { id: 'faq', href: './faq.html', label: { ar: 'الأسئلة', en: 'FAQ' } },
  { id: 'register', href: './register.html', label: { ar: 'سجل اهتمامك', en: 'Register' } },
];

const TRIAL_SESSION_KEY = 'warrior_trial_popup_dismissed';

export function openTrialModal() {
  const modal = document.getElementById('trial-modal-backdrop');
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const nameInput = modal.querySelector('input[name="name"]');
  if (nameInput) setTimeout(() => nameInput.focus(), 100);
}

export function closeTrialModal() {
  const modal = document.getElementById('trial-modal-backdrop');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  try {
    sessionStorage.setItem(TRIAL_SESSION_KEY, '1');
  } catch {
    // ignore
  }
}

export function openLightbox(src, title) {
  const lb = document.getElementById('lightbox-backdrop');
  if (!lb) return;
  const img = lb.querySelector('#lightbox-img');
  const cap = lb.querySelector('#lightbox-caption');
  if (img) {
    img.src = src;
    img.alt = title || '';
  }
  if (cap) cap.textContent = title || '';
  lb.classList.add('is-open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

export function closeLightbox() {
  const lb = document.getElementById('lightbox-backdrop');
  if (!lb) return;
  lb.classList.remove('is-open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function renderHeader(activePage, lang) {
  const isAr = lang === 'ar';
  const navHtml = NAV_ITEMS.map(
    (item) => `
      <a class="nav-link" href="${item.href}" ${item.id === activePage ? 'aria-current="page"' : ''}>
        ${item.label[lang]}
      </a>
    `
  ).join('');

  return `
    <header class="site-header">
      <div class="container site-header__inner">
        <a class="brand-mark" href="./index.html" aria-label="Warrior Club KSA">
          <img class="brand-mark__img" src="./images/warrior-logo.png" alt="Warrior Club" width="44" height="42" />
          <span>
            <span class="brand-mark__title">WARRIOR CLUB</span>
            <span class="brand-mark__sub">${isAr ? 'سيهات · ملاكمة وفنون قتالية' : 'Saihat · Boxing & MMA'}</span>
          </span>
        </a>

        <nav class="nav-links" aria-label="${isAr ? 'التنقل الرئيسي' : 'Primary navigation'}">
          ${navHtml}
        </nav>

        <div class="header-actions">
          <button type="button" id="lang-toggle-btn" class="lang-toggle" aria-label="${isAr ? 'Switch to English' : 'العربية'}">
            ${isAr ? 'EN' : 'عربي'}
          </button>
          <button type="button" id="header-trial-cta" class="btn btn--primary btn--sm" data-open-trial>
            ${isAr ? '3 أيام تجربة' : '3-Day Trial'}
          </button>
          <button type="button" id="mobile-menu-btn" class="menu-toggle" aria-expanded="false" aria-label="${isAr ? 'القائمة' : 'Menu'}">
            ${ICONS.menu}
          </button>
        </div>
      </div>
    </header>

    <div id="mobile-drawer" class="mobile-drawer" aria-hidden="true">
      ${navHtml}
      <div class="mobile-drawer__actions">
        <button type="button" class="btn btn--primary btn--full" data-open-trial>
          ${isAr ? 'احصل على 3 أيام تجربة مجاناً' : 'Claim 3-Day Free Trial'}
        </button>
        <a class="btn btn--whatsapp btn--full" href="${CLUB_CONFIG.LINKS.whatsapp}" target="_blank" rel="noopener noreferrer">
          ${ICONS.whatsapp}
          <span>${isAr ? 'واتساب النادي' : 'WhatsApp Club'}</span>
        </a>
      </div>
    </div>
  `;
}

function renderFooter(lang) {
  const isAr = lang === 'ar';
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-top">
          <div style="max-width: 320px;">
            <a class="brand-mark" href="./index.html" style="margin-bottom: 12px;">
              <img class="brand-mark__img" src="./images/warrior-logo.png" alt="Warrior Club" width="42" height="40" />
              <span>
                <span class="brand-mark__title">WARRIOR CLUB</span>
                <span class="brand-mark__sub">${isAr ? 'سيهات · المنطقة الشرقية' : 'Saihat · Eastern Province'}</span>
              </span>
            </a>
            <p class="muted" style="margin: 0; font-size: 0.86rem;">
              ${
                isAr
                  ? 'ملاكمة · فنون قتالية مختلطة · مصارعة · BJJ No-Gi — رجال وأولاد فقط. متاح الاشتراك عبر تابي وتمارا.'
                  : 'Boxing · MMA · Wrestling · BJJ No-Gi — Men & Boys Only. Tabby & Tamara installments available.'
              }
            </p>
          </div>

          <div class="footer-cols">
            <div class="footer-col">
              <h3>${isAr ? 'الصفحات' : 'Pages'}</h3>
              <ul class="footer-list">
                ${NAV_ITEMS.map((i) => `<li><a href="${i.href}">${i.label[lang]}</a></li>`).join('')}
              </ul>
            </div>

            <div class="footer-col">
              <h3>${isAr ? 'التواصل والمنصات' : 'Social & Links'}</h3>
              <ul class="footer-list">
                <li><a href="${CLUB_CONFIG.LINKS.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                <li><a href="${CLUB_CONFIG.LINKS.tiktok}" target="_blank" rel="noopener noreferrer">TikTok</a></li>
                <li><a href="${CLUB_CONFIG.LINKS.snapchat}" target="_blank" rel="noopener noreferrer">Snapchat</a></li>
                <li><a href="${CLUB_CONFIG.LINKS.memberVoice}" target="_blank" rel="noopener noreferrer">${isAr ? 'صوت المشترك' : 'Member Voice'}</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3>${isAr ? 'الموقع' : 'Location'}</h3>
              <ul class="footer-list">
                <li><a href="${CLUB_CONFIG.LINKS.location}" target="_blank" rel="noopener noreferrer">${isAr ? 'سيهات — خرائط قوقل' : 'Saihat — Google Maps'}</a></li>
                <li><a href="${CLUB_CONFIG.LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" class="ltr-isolate tabular-nums">${CLUB_CONFIG.WHATSAPP_DISPLAY}</a></li>
                <li class="subtle" style="font-size: 0.84rem;">${isAr ? 'السبت–الخميس: 3:00م – 9:00م' : 'Sat–Thu: 3:00–9:00 PM'}</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} WARRIOR CLUB KSA</span>
          <span>Tabby · Tamara</span>
        </div>
      </div>
    </footer>
  `;
}

function renderModals(lang) {
  const isAr = lang === 'ar';
  return `
    <div id="trial-modal-backdrop" class="modal-backdrop" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="trial-modal-title">
      <div class="modal-dialog">
        <button type="button" id="trial-modal-close" class="modal-close" aria-label="${isAr ? 'إغلاق' : 'Close'}">
          ${ICONS.close}
        </button>

        <div id="trial-modal-body">
          <div class="meta-line" style="margin-bottom: 10px;">
            <span class="gold-dot"></span>
            <span>${isAr ? 'عرض الزوار الجدد' : 'New Visitor Offer'}</span>
          </div>
          <h2 id="trial-modal-title" class="heading-md" style="margin-bottom: 8px;">
            ${isAr ? 'جرب وارير كلوب 3 أيام مجاناً' : 'Try Warrior Club Free for 3 Days'}
          </h2>
          <p class="muted" style="margin: 0 0 20px; font-size: 0.9rem;">
            ${
              isAr
                ? 'سجّل اسمك وبريدك الإلكتروني لتفعيل التجربة، ثم تواصل معنا مباشرة عبر واتساب لتأكيد أول حصة.'
                : 'Enter your name and email to unlock your 3-day trial, then confirm your first session on WhatsApp.'
            }
          </p>

          <form id="trial-popup-form" novalidate>
            <div style="display: flex; flex-direction: column; gap: 12px;">
              <div class="form-field">
                <label class="form-label" for="popup-name">${isAr ? 'الاسم الكامل *' : 'Full Name *'}</label>
                <input id="popup-name" name="name" type="text" class="form-input" required placeholder="${isAr ? 'الاسم الكامل' : 'Your full name'}" />
              </div>

              <div class="form-field">
                <label class="form-label" for="popup-email">${isAr ? 'البريد الإلكتروني *' : 'Email Address *'}</label>
                <input id="popup-email" name="email" type="email" class="form-input ltr-isolate" required placeholder="name@example.com" />
              </div>

              <div class="form-field">
                <label class="form-label" for="popup-program">${isAr ? 'البرنامج' : 'Program'}</label>
                <select id="popup-program" name="program" class="form-select">
                  <option value="${isAr ? 'الفنون القتالية (MMA)' : 'Martial Arts (MMA)'}">${isAr ? 'الفنون القتالية (MMA · مصارعة · BJJ)' : 'Martial Arts (MMA · Wrestling · BJJ)'}</option>
                  <option value="${isAr ? 'الملاكمة (Boxing)' : 'Boxing'}">${isAr ? 'الملاكمة (Boxing)' : 'Boxing'}</option>
                  <option value="${isAr ? 'الأطفال والناشئون (5–17)' : 'Kids & Youth (5–17)'}">${isAr ? 'الأطفال والناشئون (5–17 سنة)' : 'Kids & Youth (Ages 5–17)'}</option>
                  <option value="${isAr ? 'التدريب الشخصي' : 'Personal Training'}">${isAr ? 'التدريب الشخصي (1-on-1)' : 'Personal Training (1-on-1)'}</option>
                </select>
              </div>

              <div id="popup-error" class="form-error" aria-live="polite"></div>

              <button type="submit" id="popup-submit-btn" class="btn btn--primary btn--full">
                ${isAr ? 'تفعيل عرض الـ 3 أيام' : 'Unlock 3-Day Free Trial'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div id="lightbox-backdrop" class="modal-backdrop" aria-hidden="true" role="dialog" aria-modal="true">
      <div class="modal-dialog lightbox-dialog">
        <button type="button" id="lightbox-close" class="modal-close" aria-label="${isAr ? 'إغلاق' : 'Close'}">
          ${ICONS.close}
        </button>
        <img id="lightbox-img" src="" alt="" />
        <p id="lightbox-caption" class="muted" style="margin: 10px 4px 0; font-size: 0.88rem;"></p>
      </div>
    </div>
  `;
}

let autoPopupTimer = null;

function bindShellEvents(activePage) {
  const langBtn = document.getElementById('lang-toggle-btn');
  if (langBtn) langBtn.addEventListener('click', () => toggleLang());

  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      drawer.setAttribute('aria-hidden', String(!open));
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.innerHTML = open ? ICONS.close : ICONS.menu;
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  document.querySelectorAll('[data-open-trial]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (drawer && drawer.classList.contains('is-open')) {
        drawer.classList.remove('is-open');
        if (menuBtn) menuBtn.innerHTML = ICONS.menu;
      }
      openTrialModal();
    });
  });

  const trialBackdrop = document.getElementById('trial-modal-backdrop');
  const trialClose = document.getElementById('trial-modal-close');
  if (trialClose) trialClose.addEventListener('click', closeTrialModal);
  if (trialBackdrop) {
    trialBackdrop.addEventListener('click', (e) => {
      if (e.target === trialBackdrop) closeTrialModal();
    });
  }

  const lbBackdrop = document.getElementById('lightbox-backdrop');
  const lbClose = document.getElementById('lightbox-close');
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbBackdrop) {
    lbBackdrop.addEventListener('click', (e) => {
      if (e.target === lbBackdrop) closeLightbox();
    });
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(el.getAttribute('data-lightbox-src'), el.getAttribute('data-lightbox-title'));
    });
  });

  const popupForm = document.getElementById('trial-popup-form');
  if (popupForm) {
    popupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const lang = getLang();
      const isAr = lang === 'ar';
      const errEl = document.getElementById('popup-error');
      const name = popupForm.name.value.trim();
      const email = popupForm.email.value.trim();
      const program = popupForm.program.value;

      if (!name || name.length < 2) {
        errEl.textContent = isAr ? 'يرجى إدخال اسمك الكامل.' : 'Please enter your full name.';
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errEl.textContent = isAr ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.';
        return;
      }
      errEl.textContent = '';

      await submitLead({
        source: 'trial_popup_3days',
        name,
        email,
        program,
        language: lang,
      });

      try {
        sessionStorage.setItem(TRIAL_SESSION_KEY, '1');
      } catch {
        // ignore
      }

      const waUrl = buildTrialWhatsAppUrl({ name, program, lang });
      const body = document.getElementById('trial-modal-body');
      body.innerHTML = `
        <div class="form-success-card">
          <h3 class="form-success-card__title">${ICONS.check} <span>${isAr ? 'تم تسجيل طلبك بنجاح!' : 'Trial Request Recorded!'}</span></h3>
          <p class="muted" style="margin: 0; font-size: 0.92rem;">
            ${
              isAr
                ? `شكراً يا <strong>${name}</strong>. اضغط أدناه للتواصل عبر واتساب بنص جاهز باسمك وتأكيد تجربة الـ 3 أيام المجانية:`
                : `Thank you, <strong>${name}</strong>. Tap below to message us on WhatsApp with your pre-filled 3-day trial request:`
            }
          </p>
          <a id="popup-whatsapp-cta" class="btn btn--whatsapp btn--full" href="${waUrl}" target="_blank" rel="noopener noreferrer">
            ${ICONS.whatsapp}
            <span>${isAr ? 'تواصل عبر واتساب (تجربة 3 أيام)' : 'Confirm 3-Day Trial on WhatsApp'}</span>
          </a>
        </div>
      `;
    });
  }

  if (autoPopupTimer) clearTimeout(autoPopupTimer);
  if (activePage !== 'register') {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(TRIAL_SESSION_KEY) === '1';
    } catch {
      dismissed = false;
    }
    if (!dismissed) {
      autoPopupTimer = setTimeout(() => {
        openTrialModal();
      }, 6000);
    }
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeTrialModal();
    closeLightbox();
  }
});

export function mountPage({ pageId, titles, descriptions, renderContent, afterRender }) {
  const headerSlot = document.getElementById('app-header');
  const mainSlot = document.getElementById('page-root');
  const footerSlot = document.getElementById('app-footer');
  const modalSlot = document.getElementById('app-modals');

  function paint(lang) {
    if (titles && titles[lang]) document.title = titles[lang];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && descriptions && descriptions[lang]) {
      metaDesc.setAttribute('content', descriptions[lang]);
    }

    headerSlot.innerHTML = renderHeader(pageId, lang);
    mainSlot.innerHTML = renderContent(lang);
    footerSlot.innerHTML = renderFooter(lang);
    modalSlot.innerHTML = renderModals(lang);

    bindShellEvents(pageId);
    if (typeof afterRender === 'function') afterRender(lang);
  }

  paint(getLang());
  onLangChange((newLang) => paint(newLang));
}
