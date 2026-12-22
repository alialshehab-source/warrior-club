import { mountPage, ICONS } from '../shell.js';
import { CLUB_CONFIG, submitLead, buildTrialWhatsAppUrl } from '../../config/integrations.js';

function renderRegister(lang) {
  const isAr = lang === 'ar';

  return `
    <section class="page-intro">
      <div class="container page-intro__inner">
        <div class="page-intro__copy">
          <div class="meta-line" style="margin-bottom: 8px;">
            <span class="gold-dot"></span>
            <span>${isAr ? 'عرض 3 أيام تجربة مجاناً' : '3-Day Free Trial Offer'}</span>
          </div>
          <h1 class="display-xl">${isAr ? 'سجل اهتمامك' : 'Register Your Interest'}</h1>
          <p>
            ${
              isAr
                ? 'سجّل بياناتك الآن بدون مغادرة الصفحة، وبعدها يظهر لك مباشرة زر واتساب برسالة جاهزة باسمك لتأكيد تجربة الـ 3 أيام.'
                : 'Submit your details below without leaving the page — then tap the personalized WhatsApp button with your name to confirm your 3-day free trial.'
            }
          </p>
        </div>
      </div>
    </section>

    <section class="band band--tight">
      <div class="container">
        <div class="hub-overview-grid">
          <div class="form-card" id="register-form-container">
            <form id="register-interest-form" novalidate>
              <div class="form-grid">
                <div class="form-field">
                  <label class="form-label" for="reg-name">${isAr ? 'الاسم الكامل *' : 'Full Name *'}</label>
                  <input id="reg-name" name="name" type="text" class="form-input" required placeholder="${isAr ? 'الاسم الكامل' : 'Your full name'}" />
                </div>

                <div class="form-field">
                  <label class="form-label" for="reg-phone">${isAr ? 'رقم الجوال *' : 'Mobile Number *'}</label>
                  <input id="reg-phone" name="phone" type="tel" class="form-input ltr-isolate" required placeholder="05XXXXXXXX" />
                </div>

                <div class="form-field form-field--full">
                  <label class="form-label" for="reg-email">${isAr ? 'البريد الإلكتروني *' : 'Email Address *'}</label>
                  <input id="reg-email" name="email" type="email" class="form-input ltr-isolate" required placeholder="name@example.com" />
                </div>

                <div class="form-field">
                  <label class="form-label" for="reg-program">${isAr ? 'البرنامج والفئة العمرية' : 'Program & Age Group'}</label>
                  <select id="reg-program" name="program" class="form-select">
                    <option value="${isAr ? 'فنون قتالية — كبار (18+)' : 'Martial Arts — Adults (18+)'}">${isAr ? 'فنون قتالية — كبار (18+ · 7:45–9:00م)' : 'Martial Arts — Adults (18+ · 7:45–9:00 PM)'}</option>
                    <option value="${isAr ? 'ملاكمة — كبار (18+)' : 'Boxing — Adults (18+)'}">${isAr ? 'ملاكمة — كبار (18+ · 6:30–7:45م)' : 'Boxing — Adults (18+ · 6:30–7:45 PM)'}</option>
                    <option value="${isAr ? 'فنون قتالية — ناشئون (9–17)' : 'Martial Arts — Youth (9–17)'}">${isAr ? 'فنون قتالية — ناشئون (9–17 · 4:00–5:00م)' : 'Martial Arts — Youth (9–17 · 4:00–5:00 PM)'}</option>
                    <option value="${isAr ? 'ملاكمة — ناشئون (9–17)' : 'Boxing — Youth (9–17)'}">${isAr ? 'ملاكمة — ناشئون (9–17 · 5:00–6:00م)' : 'Boxing — Youth (9–17 · 5:00–6:00 PM)'}</option>
                    <option value="${isAr ? 'فنون قتالية — أشبال (5–8)' : 'Martial Arts — Kids (5–8)'}">${isAr ? 'فنون قتالية — أشبال (5–8 · 3:00–3:45م)' : 'Martial Arts — Kids (5–8 · 3:00–3:45 PM)'}</option>
                    <option value="${isAr ? 'ملاكمة — أشبال (8–10)' : 'Boxing — Kids (8–10)'}">${isAr ? 'ملاكمة — أشبال (8–10 · 3:00–3:45م)' : 'Boxing — Kids (8–10 · 3:00–3:45 PM)'}</option>
                    <option value="${isAr ? 'التدريب الشخصي' : 'Personal Training'}">${isAr ? 'التدريب الشخصي (حسب التنسيق)' : 'Personal Training (By Arrangement)'}</option>
                  </select>
                </div>

                <div class="form-field">
                  <label class="form-label" for="reg-track">${isAr ? 'نظام الحضور' : 'Weekly Track'}</label>
                  <select id="reg-track" name="track" class="form-select">
                    <option value="${isAr ? 'تجربة 3 أيام مجاناً' : '3-Day Free Trial'}">${isAr ? 'تجربة 3 أيام مجاناً أولاً' : '3-Day Free Trial First'}</option>
                    <option value="${isAr ? '3 أيام / أسبوع (مرنة)' : '3 Days / Week'}">${isAr ? '3 أيام في الأسبوع (مرنة)' : '3 Days / Week (Flexible)'}</option>
                    <option value="${isAr ? '6 أيام / أسبوع' : '6 Days / Week'}">${isAr ? '6 أيام في الأسبوع' : '6 Days / Week'}</option>
                    <option value="${isAr ? 'تدريب شخصي' : 'Personal Training'}">${isAr ? 'تدريب شخصي' : 'Personal Training'}</option>
                  </select>
                </div>

                <div class="form-field form-field--full">
                  <label class="form-label" for="reg-notes">${isAr ? 'ملاحظات (اختياري)' : 'Notes (Optional)'}</label>
                  <textarea id="reg-notes" name="notes" class="form-textarea" placeholder="${isAr ? 'أي استفسار إضافي أو رغبة في تابي/تمارا...' : 'Any extra notes or Tabby/Tamara inquiry...'}"></textarea>
                </div>

                <div id="register-error" class="form-error form-field--full" aria-live="polite"></div>

                <div class="form-field--full">
                  <button type="submit" id="register-submit-btn" class="btn btn--primary btn--full">
                    ${isAr ? 'إرسال وتفعيل عرض الـ 3 أيام' : 'Submit & Unlock 3-Day Trial'}
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div>
            <h2 class="heading-sm" style="margin-bottom: 12px;">${isAr ? 'معلومات النادي' : 'Club Details'}</h2>
            <ul class="clean-list">
              <li>
                <span class="clean-list__title">${isAr ? 'الموقع' : 'Location'}</span>
                <a class="text-link" href="${CLUB_CONFIG.LINKS.location}" target="_blank" rel="noopener noreferrer">${isAr ? 'سيهات · خرائط قوقل' : 'Saihat · Google Maps'}</a>
              </li>
              <li>
                <span class="clean-list__title">${isAr ? 'واتساب' : 'WhatsApp'}</span>
                <a class="ltr-isolate tabular-nums" href="${CLUB_CONFIG.LINKS.whatsapp}" target="_blank" rel="noopener noreferrer">${CLUB_CONFIG.WHATSAPP_DISPLAY}</a>
              </li>
              <li>
                <span class="clean-list__title">${isAr ? 'الأوقات' : 'Hours'}</span>
                <span class="clean-list__sub">${isAr ? 'السبت – الخميس: 3:00م – 9:00م' : 'Sat – Thu: 3:00 – 9:00 PM'}</span>
              </li>
              <li>
                <span class="clean-list__title">${isAr ? 'التقسيط' : 'Installments'}</span>
                <span class="clean-list__sub">${isAr ? 'تابي (Tabby) وتمارا (Tamara)' : 'Tabby & Tamara'}</span>
              </li>
              <li>
                <span class="clean-list__title">${isAr ? 'صوت المشترك' : 'Member Voice'}</span>
                <a class="text-link" href="${CLUB_CONFIG.LINKS.memberVoice}" target="_blank" rel="noopener noreferrer">${isAr ? 'نموذج الملاحظات' : 'Feedback Form'}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}

function bindRegisterForm(lang) {
  const form = document.getElementById('register-interest-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const isAr = lang === 'ar';
    const errEl = document.getElementById('register-error');

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();
    const program = form.program.value;
    const track = form.track.value;
    const notes = form.notes.value.trim();

    if (!name || name.length < 2) {
      errEl.textContent = isAr ? 'يرجى إدخال اسمك الكامل.' : 'Please enter your full name.';
      return;
    }
    if (!phone || phone.replace(/\D/g, '').length < 9) {
      errEl.textContent = isAr ? 'يرجى إدخال رقم جوال صحيح.' : 'Please enter a valid mobile number.';
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errEl.textContent = isAr ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.';
      return;
    }

    errEl.textContent = '';

    await submitLead({
      source: 'register_interest_page',
      name,
      phone,
      email,
      program,
      track,
      notes,
      language: lang,
    });

    const waUrl = buildTrialWhatsAppUrl({ name, program, lang });
    const container = document.getElementById('register-form-container');
    container.innerHTML = `
      <div class="form-success-card">
        <h2 class="form-success-card__title">${ICONS.check} <span>${isAr ? 'تم تسجيل اهتمامك بنجاح!' : 'Interest Registered!'}</span></h2>
        <p class="muted" style="margin: 0; font-size: 0.94rem; line-height: 1.65;">
          ${
            isAr
              ? `أهلاً بك يا <strong>${name}</strong>. اضغط على الزر أدناه للتواصل معنا عبر واتساب برسالة جاهزة باسمك لتأكيد تجربة الـ 3 أيام المجانية في <strong>${program}</strong>:`
              : `Welcome, <strong>${name}</strong>. Tap below to message us on WhatsApp with your pre-filled 3-day free trial request for <strong>${program}</strong>:`
          }
        </p>
        <a id="register-whatsapp-cta" class="btn btn--whatsapp btn--full" href="${waUrl}" target="_blank" rel="noopener noreferrer">
          ${ICONS.whatsapp}
          <span>${isAr ? 'تواصل عبر واتساب (تجربة 3 أيام)' : 'Message on WhatsApp (3-Day Trial)'}</span>
        </a>
        <button type="button" id="register-another-btn" class="btn btn--soft btn--sm" style="align-self: flex-start;">
          ${isAr ? 'تسجيل شخص آخر' : 'Register Another'}
        </button>
      </div>
    `;

    const anotherBtn = document.getElementById('register-another-btn');
    if (anotherBtn) anotherBtn.addEventListener('click', () => window.location.reload());
  });
}

mountPage({
  pageId: 'register',
  titles: {
    ar: 'سجل اهتمامك | وارير كلوب سيهات',
    en: 'Register Interest | Warrior Club KSA',
  },
  descriptions: {
    ar: 'سجل اهتمامك في نادي وارير كلوب سيهات للحصول على 3 أيام تجربة مجانية.',
    en: 'Register your interest at Warrior Club Saihat for a 3-day free trial.',
  },
  renderContent: renderRegister,
  afterRender: bindRegisterForm,
});
