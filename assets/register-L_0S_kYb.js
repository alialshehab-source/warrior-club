import{m as b,I as c,C as i,r as v,s as $,a as h}from"./shell-BtVPFAqQ.js";function y(r){const e=r==="ar";return`
    <section class="page-intro">
      <div class="container page-intro__inner">
        <div class="page-intro__copy">
          <div class="offer-pill" style="margin-bottom: 10px;">
            ${c.gift}
            <span>${e?"عرض 3 أيام تجربة مجاناً":"3-Day Free Trial Offer"}</span>
          </div>
          <h1 class="display-xl">${e?"سجل اهتمامك":"Register Your Interest"}</h1>
          <p>
            ${e?"سجّل بياناتك الآن بدون مغادرة الصفحة، وبعدها يظهر لك مباشرة زر واتساب برسالة جاهزة باسمك لتأكيد تجربة الـ 3 أيام.":"Submit your details below without leaving the page — then tap the personalized WhatsApp button with your name to confirm your 3-day free trial."}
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
                  <label class="form-label" for="reg-name">${e?"الاسم الكامل *":"Full Name *"}</label>
                  <input id="reg-name" name="name" type="text" class="form-input" required placeholder="${e?"الاسم الكامل":"Your full name"}" />
                </div>

                <div class="form-field">
                  <label class="form-label" for="reg-phone">${e?"رقم الجوال *":"Mobile Number *"}</label>
                  <input id="reg-phone" name="phone" type="tel" class="form-input ltr-isolate" required placeholder="05XXXXXXXX" />
                </div>

                <div class="form-field form-field--full">
                  <label class="form-label" for="reg-email">${e?"البريد الإلكتروني *":"Email Address *"}</label>
                  <input id="reg-email" name="email" type="email" class="form-input ltr-isolate" required placeholder="name@example.com" />
                </div>

                <div class="form-field">
                  <label class="form-label" for="reg-program">${e?"البرنامج والفئة العمرية":"Program & Age Group"}</label>
                  <select id="reg-program" name="program" class="form-select">
                    <option value="${e?"فنون قتالية — كبار (18+)":"Martial Arts — Adults (18+)"}">${e?"فنون قتالية — كبار (18+ · 7:45–9:00م)":"Martial Arts — Adults (18+ · 7:45–9:00 PM)"}</option>
                    <option value="${e?"ملاكمة — كبار (18+)":"Boxing — Adults (18+)"}">${e?"ملاكمة — كبار (18+ · 6:30–7:45م)":"Boxing — Adults (18+ · 6:30–7:45 PM)"}</option>
                    <option value="${e?"فنون قتالية — ناشئون (9–17)":"Martial Arts — Youth (9–17)"}">${e?"فنون قتالية — ناشئون (9–17 · 4:00–5:00م)":"Martial Arts — Youth (9–17 · 4:00–5:00 PM)"}</option>
                    <option value="${e?"ملاكمة — ناشئون (9–17)":"Boxing — Youth (9–17)"}">${e?"ملاكمة — ناشئون (9–17 · 5:00–6:00م)":"Boxing — Youth (9–17 · 5:00–6:00 PM)"}</option>
                    <option value="${e?"فنون قتالية — أشبال (5–8)":"Martial Arts — Kids (5–8)"}">${e?"فنون قتالية — أشبال (5–8 · 3:00–3:45م)":"Martial Arts — Kids (5–8 · 3:00–3:45 PM)"}</option>
                    <option value="${e?"ملاكمة — أشبال (8–10)":"Boxing — Kids (8–10)"}">${e?"ملاكمة — أشبال (8–10 · 3:00–3:45م)":"Boxing — Kids (8–10 · 3:00–3:45 PM)"}</option>
                    <option value="${e?"التدريب الشخصي":"Personal Training"}">${e?"التدريب الشخصي (حسب التنسيق)":"Personal Training (By Arrangement)"}</option>
                  </select>
                </div>

                <div class="form-field">
                  <label class="form-label" for="reg-track">${e?"نظام الحضور":"Weekly Track"}</label>
                  <select id="reg-track" name="track" class="form-select">
                    <option value="${e?"تجربة 3 أيام مجاناً":"3-Day Free Trial"}">${e?"تجربة 3 أيام مجاناً أولاً":"3-Day Free Trial First"}</option>
                    <option value="${e?"3 أيام / أسبوع (مرنة)":"3 Days / Week"}">${e?"3 أيام في الأسبوع (مرنة)":"3 Days / Week (Flexible)"}</option>
                    <option value="${e?"6 أيام / أسبوع":"6 Days / Week"}">${e?"6 أيام في الأسبوع":"6 Days / Week"}</option>
                    <option value="${e?"تدريب شخصي":"Personal Training"}">${e?"تدريب شخصي":"Personal Training"}</option>
                  </select>
                </div>

                <div class="form-field form-field--full">
                  <label class="form-label" for="reg-notes">${e?"ملاحظات (اختياري)":"Notes (Optional)"}</label>
                  <textarea id="reg-notes" name="notes" class="form-textarea" placeholder="${e?"أي استفسار إضافي أو رغبة في تابي/تمارا...":"Any extra notes or Tabby/Tamara inquiry..."}"></textarea>
                </div>

                <div id="register-error" class="form-error form-field--full" aria-live="polite"></div>

                <div class="form-field--full">
                  <button type="submit" id="register-submit-btn" class="btn btn--primary btn--full">
                    ${e?"إرسال وتفعيل عرض الـ 3 أيام":"Submit & Unlock 3-Day Trial"}
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div>
            <h2 class="heading-sm" style="margin-bottom: 12px;">${e?"معلومات النادي":"Club Details"}</h2>
            <ul class="clean-list">
              <li>
                <span class="clean-list__title">${e?"الموقع":"Location"}</span>
                <a class="text-link" href="${i.LINKS.location}" target="_blank" rel="noopener noreferrer">${e?"سيهات · خرائط قوقل":"Saihat · Google Maps"}</a>
              </li>
              <li>
                <span class="clean-list__title">${e?"واتساب":"WhatsApp"}</span>
                <a class="ltr-isolate tabular-nums" href="${i.LINKS.whatsapp}" target="_blank" rel="noopener noreferrer">${i.WHATSAPP_DISPLAY}</a>
              </li>
              <li>
                <span class="clean-list__title">${e?"الأوقات":"Hours"}</span>
                <span class="clean-list__sub">${e?"السبت – الخميس: 3:00م – 9:00م":"Sat – Thu: 3:00 – 9:00 PM"}</span>
              </li>
              <li>
                <span class="clean-list__title">${e?"التقسيط":"Installments"}</span>
                <span>${v("sm")}</span>
              </li>
              <li>
                <span class="clean-list__title">${e?"صوت المشترك":"Member Voice"}</span>
                <a class="text-link" href="${i.LINKS.memberVoice}" target="_blank" rel="noopener noreferrer">${e?"نموذج الملاحظات":"Feedback Form"}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `}function A(r){const e=document.getElementById("register-interest-form");e&&e.addEventListener("submit",async p=>{p.preventDefault();const t=r==="ar",s=document.getElementById("register-error"),a=e.name.value.trim(),n=e.phone.value.trim(),o=e.email.value.trim(),l=e.program.value,m=e.track.value,u=e.notes.value.trim();if(!a||a.length<2){s.textContent=t?"يرجى إدخال اسمك الكامل.":"Please enter your full name.";return}if(!n||n.replace(/\D/g,"").length<9){s.textContent=t?"يرجى إدخال رقم جوال صحيح.":"Please enter a valid mobile number.";return}if(!o||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o)){s.textContent=t?"يرجى إدخال بريد إلكتروني صحيح.":"Please enter a valid email address.";return}s.textContent="",await $({source:"register_interest_page",name:a,phone:n,email:o,program:l,track:m,notes:u,language:r});const f=h({name:a,program:l,lang:r}),g=document.getElementById("register-form-container");g.innerHTML=`
      <div class="form-success-card">
        <h2 class="form-success-card__title">${c.check} <span>${t?"تم تسجيل اهتمامك بنجاح!":"Interest Registered!"}</span></h2>
        <p class="muted" style="margin: 0; font-size: 0.94rem; line-height: 1.65;">
          ${t?`أهلاً بك يا <strong>${a}</strong>. اضغط على الزر أدناه للتواصل معنا عبر واتساب برسالة جاهزة باسمك لتأكيد تجربة الـ 3 أيام المجانية في <strong>${l}</strong>:`:`Welcome, <strong>${a}</strong>. Tap below to message us on WhatsApp with your pre-filled 3-day free trial request for <strong>${l}</strong>:`}
        </p>
        <a id="register-whatsapp-cta" class="btn btn--whatsapp btn--full" href="${f}" target="_blank" rel="noopener noreferrer">
          ${c.whatsapp}
          <span>${t?"تواصل عبر واتساب (تجربة 3 أيام)":"Message on WhatsApp (3-Day Trial)"}</span>
        </a>
        <button type="button" id="register-another-btn" class="btn btn--soft btn--sm" style="align-self: flex-start;">
          ${t?"تسجيل شخص آخر":"Register Another"}
        </button>
      </div>
    `;const d=document.getElementById("register-another-btn");d&&d.addEventListener("click",()=>window.location.reload())})}b({pageId:"register",titles:{ar:"سجل اهتمامك | وارير كلوب سيهات",en:"Register Interest | Warrior Club KSA"},descriptions:{ar:"سجل اهتمامك في نادي وارير كلوب سيهات للحصول على 3 أيام تجربة مجانية.",en:"Register your interest at Warrior Club Saihat for a 3-day free trial."},renderContent:y,afterRender:A});
