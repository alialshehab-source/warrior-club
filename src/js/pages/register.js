import { mountPage, ICONS } from '../shell.js';
import { CLUB_CONFIG, submitLead, buildTrialWhatsAppUrl } from '../../config/integrations.js';

function renderRegister(lang) {
  const isAr = lang === 'ar';

  return `
    <section class="page-hero">
      <div class="container page-hero__inner">
        <div class="eyebrow">${isAr ? 'سجل اهتمامك · عرض 3 أيام تجربة مجاناً' : 'REGISTER INTEREST · 3-DAY FREE TRIAL'}</div>
        <h1 class="display-xl">${isAr ? 'ابدأ تجربتك المجانية لثلاثة أيام في وارير كلوب' : 'Claim Your 3-Day Free Trial at Warrior Club'}</h1>
        <p>
          ${
            isAr
              ? 'عبّئ بياناتك في النموذج أدناه ليتم تسجيل اهتمامك فوراً، وبعد التسجيل سيظهر لك زر تواصل مباشر عبر واتساب برسالة جاهزة باسمك لتأكيد موعد أول حصة.'
              : 'Complete the form below to register your interest without leaving the page. Immediately after submitting, you will get a personalized WhatsApp button pre-filled with your name for the 3-day free trial.'
          }
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="split-feature" style="align-items: start;">
          <div class="form-panel" id="register-form-container">
            <h2 class="heading-md" style="margin-bottom: 8px;">${isAr ? 'نموذج تسجيل الاهتمام' : 'Interest & Trial Registration Form'}</h2>
            <p class="muted" style="margin: 0 0 24px; font-size: 0.92rem;">
              ${isAr ? 'البيانات مهيّأة للربط التلقائي مع Google Sheets عبر Make.com فور تفعيل رابط الـ Webhook.' : 'Structured for automated Google Sheets sync via Make.com Webhook once connected.'}
            </p>

            <form id="register-interest-form" novalidate>
              <div class="form-grid">
                <div class="form-field">
                  <label class="form-label" for="reg-name">${isAr ? 'الاسم الكامل *' : 'Full Name *'}</label>
                  <input id="reg-name" name="name" type="text" class="form-input" required placeholder="${isAr ? 'الاسم الثلاثي أو الثنائي' : 'Your full name'}" />
                </div>

                <div class="form-field">
                  <label class="form-label" for="reg-phone">${isAr ? 'رقم الجوال (واتساب) *' : 'Mobile Number (WhatsApp) *'}</label>
                  <input id="reg-phone" name="phone" type="tel" class="form-input ltr-isolate" required placeholder="05XXXXXXXX" />
                </div>

                <div class="form-field form-field--full">
                  <label class="form-label" for="reg-email">${isAr ? 'البريد الإلكتروني *' : 'Email Address *'}</label>
                  <input id="reg-email" name="email" type="email" class="form-input ltr-isolate" required placeholder="name@example.com" />
                </div>

                <div class="form-field">
                  <label class="form-label" for="reg-program">${isAr ? 'البرنامج والفئة العمرية *' : 'Program & Age Group *'}</label>
                  <select id="reg-program" name="program" class="form-select">
                    <option value="${isAr ? 'فنون قتالية — كبار (18+)' : 'Martial Arts — Adults (18+)'}">${isAr ? 'فنون قتالية — كبار (18+ · 7:45–9:00م)' : 'Martial Arts — Adults (18+ · 7:45–9:00 PM)'}</option>
                    <option value="${isAr ? 'ملاكمة — كبار (18+)' : 'Boxing — Adults (18+)'}">${isAr ? 'ملاكمة — كبار (18+ · 6:30–7:45م)' : 'Boxing — Adults (18+ · 6:30–7:45 PM)'}</option>
                    <option value="${isAr ? 'فنون قتالية — ناشئون (9–17)' : 'Martial Arts — Youth (9–17)'}">${isAr ? 'فنون قتالية — ناشئون (9–17 · 4:00–5:00م)' : 'Martial Arts — Youth (9–17 · 4:00–5:00 PM)'}</option>
                    <option value="${isAr ? 'ملاكمة — ناشئون (9–17)' : 'Boxing — Youth (9–17)'}">${isAr ? 'ملاكمة — ناشئون (9–17 · 5:00–6:00م)' : 'Boxing — Youth (9–17 · 5:00–6:00 PM)'}</option>
                    <option value="${isAr ? 'فنون قتالية — أشبال (5–8)' : 'Martial Arts — Kids (5–8)'}">${isAr ? 'فنون قتالية — أشبال (5–8 · 3:00–3:45م)' : 'Martial Arts — Kids (5–8 · 3:00–3:45 PM)'}</option>
                    <option value="${isAr ? 'ملاكمة — أشبال (8–10)' : 'Boxing — Kids (8–10)'}">${isAr ? 'ملاكمة — أشبال (8–10 · 3:00–3:45م)' : 'Boxing — Kids (8–10 · 3:00–3:45 PM)'}</option>
                    <option value="${isAr ? 'تدريب شخصي (1-on-1)' : 'Personal Training (1-on-1)'}">${isAr ? 'التدريب الشخصي (حسب التنسيق)' : 'Personal Training (By Arrangement)'}</option>
                  </select>
                </div>

                <div class="form-field">
                  <label class="form-label" for="reg-track">${isAr ? 'نظام الحضور المفضّل' : 'Preferred Weekly Track'}</label>
                  <select id="reg-track" name="track" class="form-select">
                    <option value="${isAr ? 'تجربة 3 أيام مجانية أولاً' : '3-Day Free Trial First'}">${isAr ? 'تجربة 3 أيام مجانية أولاً' : '3-Day Free Trial First'}</option>
                    <option value="${isAr ? '3 أيام في الأسبوع (مرنة)' : '3 Days / Week (Flexible)'}">${isAr ? '3 أيام في الأسبوع (مرنة)' : '3 Days / Week (Flexible)'}</option>
                    <option value="${isAr ? '6 أيام في الأسبوع' : '6 Days / Week'}">${isAr ? '6 أيام في الأسبوع' : '6 Days / Week'}</option>
                    <option value="${isAr ? 'تدريب شخصي' : 'Personal Training'}">${isAr ? 'تدريب شخصي' : 'Personal Training'}</option>
                  </select>
                </div>

                <div class="form-field form-field--full">
                  <label class="form-label" for="reg-notes">${isAr ? 'ملاحظات إضافية (اختياري)' : 'Additional Notes (Optional)'}</label>
                  <textarea id="reg-notes" name="notes" class="form-textarea" placeholder="${isAr ? 'مثلاً: مبتدئ تماماً، أو أرغب في الاستفسار عن تقسيط تابي/تمارا...' : 'e.g. Complete beginner, or asking about Tabby/Tamara installments...'}"></textarea>
                </div>

                <div id="register-error" class="form-error form-field--full" aria-live="polite"></div>

                <div class="form-field--full">
                  <button type="submit" id="register-submit-btn" class="btn btn--primary btn--full">
                    ${isAr ? 'تسجيل الاهتمام وتفعيل عرض الـ 3 أيام' : 'Submit Interest & Unlock 3-Day Trial'}
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div>
            <div class="eyebrow">${isAr ? 'معلومات التواصل والموقع' : 'DIRECT CLUB DETAILS'}</div>
            <h2 class="heading-md" style="margin-bottom: 12px;">${isAr ? 'نادي وارير كلوب — سيهات' : 'Warrior Club — Saihat'}</h2>
            <p class="muted" style="margin: 0 0 20px; font-size: 0.94rem; line-height: 1.7;">
              ${
                isAr
                  ? 'نستقبل الرجال والأولاد من عمر 5 سنوات فأكثر طوال الأسبوع من السبت إلى الخميس.'
                  : 'Welcoming men and boys ages 5 and above six days a week from Saturday through Thursday.'
              }
            </p>

            <ul class="rule-list">
              <li>
                <span class="rule-list__key">${isAr ? 'الموقع' : 'Location'}</span>
                <span class="rule-list__val">
                  <a href="${CLUB_CONFIG.LINKS.location}" target="_blank" rel="noopener noreferrer" style="color: var(--color-primary);">
                    ${isAr ? 'سيهات · افتح خرائط قوقل' : 'Saihat · Open Google Maps'}
                  </a>
                </span>
              </li>
              <li>
                <span class="rule-list__key">${isAr ? 'واتساب النادي' : 'Club WhatsApp'}</span>
                <span class="rule-list__val ltr-isolate tabular-nums">
                  <a href="${CLUB_CONFIG.LINKS.whatsapp}" target="_blank" rel="noopener noreferrer">${CLUB_CONFIG.WHATSAPP_DISPLAY}</a>
                </span>
              </li>
              <li>
                <span class="rule-list__key">${isAr ? 'أوقات التدريب' : 'Class Hours'}</span>
                <span class="rule-list__val">${isAr ? 'السبت – الخميس: 3:00م – 9:00م' : 'Sat – Thu: 3:00 PM – 9:00 PM'}</span>
              </li>
              <li>
                <span class="rule-list__key">${isAr ? 'خيارات التقسيط' : 'Installments'}</span>
                <span class="rule-list__val">${isAr ? 'تابي (Tabby) وتمارا (Tamara)' : 'Tabby & Tamara Available'}</span>
              </li>
              <li>
                <span class="rule-list__key">${isAr ? 'صوت المشترك' : 'Member Voice'}</span>
                <span class="rule-list__val">
                  <a href="${CLUB_CONFIG.LINKS.memberVoice}" target="_blank" rel="noopener noreferrer" style="color: var(--color-primary);">
                    ${isAr ? 'نموذج الملاحظات والاقتراحات' : 'Official Feedback Form'}
                  </a>
                </span>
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

    // Submit via Make.com-ready helper (does NOT redirect away)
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
        <h2 class="form-success-card__title">${ICONS.check} <span>${isAr ? 'تم تسجيل اهتمامك بنجاح!' : 'Interest Registered Successfully!'}</span></h2>
        <p class="muted" style="margin: 0; font-size: 0.96rem; line-height: 1.7;">
          ${
            isAr
              ? `أهلاً بك يا <strong>${name}</strong> في وارير كلوب. تم حفظ بياناتك بنجاح. اضغط على الزر أدناه للتواصل معنا مباشرة عبر واتساب بنص جاهز باسمك لتأكيد تجربة الـ 3 أيام المجانية في <strong>${program}</strong>:`
              : `Welcome to Warrior Club, <strong>${name}</strong>. Your details have been saved. Tap below to open WhatsApp with your pre-filled message and confirm your 3-day free trial for <strong>${program}</strong>:`
          }
        </p>

        <a id="register-whatsapp-cta" class="btn btn--whatsapp btn--full" href="${waUrl}" target="_blank" rel="noopener noreferrer">
          ${ICONS.whatsapp}
          <span>${isAr ? 'تواصل عبر واتساب لتأكيد تجربة الـ 3 أيام' : 'Message Club on WhatsApp (3-Day Trial)'}</span>
        </a>

        <button type="button" id="register-another-btn" class="btn btn--ghost btn--sm" style="align-self: flex-start;">
          ${isAr ? 'تسجيل شخص آخر' : 'Register Another Person'}
        </button>
      </div>
    `;

    const anotherBtn = document.getElementById('register-another-btn');
    if (anotherBtn) {
      anotherBtn.addEventListener('click', () => window.location.reload());
    }
  });
}

mountPage({
  pageId: 'register',
  titles: {
    ar: 'سجل اهتمامك (تجربة 3 أيام مجاناً) | وارير كلوب سيهات',
    en: 'Register Interest (3-Day Free Trial) | Warrior Club KSA',
  },
  descriptions: {
    ar: 'سجل اهتمامك في نادي وارير كلوب سيهات للحصول على 3 أيام تجربة مجانية في الملاكمة أو الفنون القتالية المختلطة وتواصل معنا مباشرة عبر واتساب.',
    en: 'Register your interest at Warrior Club Saihat for a 3-day free trial in Boxing or MMA and connect directly via WhatsApp.',
  },
  renderContent: renderRegister,
  afterRender: bindRegisterForm,
});
