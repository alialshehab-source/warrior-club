(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&a(d)}).observe(document,{childList:!0,subtree:!0});function o(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=o(r);fetch(r.href,i)}})();const B="warrior_club_lang",y=new Set;function f(){try{const t=localStorage.getItem(B);if(t==="en"||t==="ar")return t}catch{}return"ar"}function L(t){const e=document.documentElement;e.lang=t,e.dir=t==="ar"?"rtl":"ltr"}function I(t){const e=t==="en"?"en":"ar";try{localStorage.setItem(B,e)}catch{}L(e),y.forEach(o=>o(e))}function E(){I(f()==="ar"?"en":"ar")}function _(t){return y.add(t),()=>y.delete(t)}L(f());const s={menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',plus:'<svg class="faq-item__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',chevronLeft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',chevronRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',whatsapp:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.78 1.21 5.46 0 9.91-4.45 9.91-9.91C21.94 6.45 17.5 2 12.04 2zm5.77 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.14-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.39-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .9 2.15.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.77 1.27 1.66 2.06 1.14 1.02 2.11 1.34 2.41 1.49.29.15.46.12.64-.07.17-.2.74-.86.94-1.16.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z"/></svg>',mma:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><path d="M9 12h6"/><path d="M12 9v6"/></svg>',boxing:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V7a4 4 0 0 0-4-4H9a5 5 0 0 0-5 5v3a6 6 0 0 0 6 6h4a4 4 0 0 0 4-4v-2Z"/><path d="M18 11h1.5a2.5 2.5 0 0 1 0 5H18"/><path d="M8 17v4h8v-4"/><path d="M8 9h5"/></svg>',flame:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',zap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',grappling:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',award:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>',gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>',mapPin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'};function T(t="md"){return`
    <span class="pay-logo pay-logo--tabby" aria-label="Tabby">
      <svg height="${t==="sm"?24:30}" viewBox="0 0 98 34" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="tabby">
        <rect width="98" height="34" rx="8" fill="#3BFFC0"/>
        <text x="49" y="23.5" text-anchor="middle" fill="#111111" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="18.5" letter-spacing="-0.6">tabby</text>
      </svg>
    </span>
  `}function P(t="md"){const e=t==="sm"?24:30,o=`tamara-grad-${t}-${Math.floor(Math.random()*1e4)}`;return`
    <span class="pay-logo pay-logo--tamara" aria-label="Tamara">
      <svg height="${e}" viewBox="0 0 116 34" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="tamara">
        <defs>
          <linearGradient id="${o}" x1="0" y1="0" x2="116" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F7A688"/>
            <stop offset="48%" stop-color="#D474F4"/>
            <stop offset="100%" stop-color="#79A9FA"/>
          </linearGradient>
        </defs>
        <rect width="116" height="34" rx="8" fill="url(#${o})"/>
        <text x="58" y="23" text-anchor="middle" fill="#111111" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="17" letter-spacing="-0.4">tamara</text>
      </svg>
    </span>
  `}function N(t="md"){return`
    <div class="pay-logos" aria-label="Tabby and Tamara">
      ${T(t)}
      ${P(t)}
    </div>
  `}const c={WHATSAPP_NUMBER:"966583159590",WHATSAPP_DISPLAY:"+966 58 315 9590",LINKS:{location:"https://share.google/ZhbAzr9aHc2aWG8fP",whatsapp:"https://wa.me/966583159590",instagram:"https://www.instagram.com/warriorclub.ksa",tiktok:"https://tiktok.com/@warriorclub.ksa",snapchat:"https://www.snapchat.com/add/warriorclub.ksa",memberVoice:"https://forms.gle/LgzKKg3yryFD1bJRA"}};function W({name:t,program:e,lang:o="ar"}){const a=(t||"").trim(),r=(e||"").trim(),i=o==="en"?`Hello Warrior Club, my name is ${a}. I am interested in claiming the 3-day free trial${r?` (${r})`:""}.`:`السلام عليكم نادي وارير كلوب، أنا ${a} ومهتم بالحصول على تجربة الـ 3 أيام المجانية${r?` (${r})`:""}.`;return`https://wa.me/${c.WHATSAPP_NUMBER}?text=${encodeURIComponent(i)}`}function q({productName:t,size:e,lang:o="ar"}){const a=o==="en"?`Hello Warrior Club, I would like to inquire/order from the club shop: ${t}${e?` (Size: ${e})`:""}.`:`السلام عليكم نادي وارير كلوب، أرغب بالاستفسار / طلب المنتج التالي من النادي: ${t}${e?` (المقاس: ${e})`:""}.`;return`https://wa.me/${c.WHATSAPP_NUMBER}?text=${encodeURIComponent(a)}`}function z({planTitle:t,lang:e="ar"}){const o=e==="en"?`Hello Warrior Club, I would like to inquire about subscribing to: ${t}.`:`السلام عليكم نادي وارير كلوب، أرغب بالاشتراك والاستفسار عن: ${t}.`;return`https://wa.me/${c.WHATSAPP_NUMBER}?text=${encodeURIComponent(o)}`}async function H(t){const e={...t,submittedAt:new Date().toISOString(),club:"Warrior Club KSA"};try{const o=JSON.parse(localStorage.getItem("warrior_club_leads")||"[]");o.push(e),localStorage.setItem("warrior_club_leads",JSON.stringify(o))}catch{}return e}const S=[{id:"home",href:"./index.html",label:{ar:"الرئيسية",en:"Home"}},{id:"about",href:"./about.html",label:{ar:"عن النادي",en:"About"}},{id:"programs",href:"./programs.html",label:{ar:"الجدول والأسعار",en:"Schedule & Pricing"}},{id:"store",href:"./store.html",label:{ar:"المنتجات",en:"Shop"}},{id:"faq",href:"./faq.html",label:{ar:"الأسئلة",en:"FAQ"}},{id:"register",href:"./register.html",label:{ar:"سجل اهتمامك",en:"Register"}}],k="warrior_trial_popup_dismissed";function A(){const t=document.getElementById("trial-modal-backdrop");if(!t)return;t.classList.add("is-open"),t.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden";const e=t.querySelector('input[name="name"]');e&&setTimeout(()=>e.focus(),100)}function x(){const t=document.getElementById("trial-modal-backdrop");if(t){t.classList.remove("is-open"),t.setAttribute("aria-hidden","true"),document.body.style.overflow="";try{sessionStorage.setItem(k,"1")}catch{}}}function R(t,e){const o=document.getElementById("lightbox-backdrop");if(!o)return;const a=o.querySelector("#lightbox-img"),r=o.querySelector("#lightbox-caption");a&&(a.src=t,a.alt=e||""),r&&(r.textContent=e||""),o.classList.add("is-open"),o.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden"}function w(){const t=document.getElementById("lightbox-backdrop");t&&(t.classList.remove("is-open"),t.setAttribute("aria-hidden","true"),document.body.style.overflow="")}function j(t,e){const o=e==="ar",a=S.map(r=>`
      <a class="nav-link" href="${r.href}" ${r.id===t?'aria-current="page"':""}>
        ${r.label[e]}
      </a>
    `).join("");return`
    <header class="site-header">
      <div class="container site-header__inner">
        <a class="brand-mark" href="./index.html" aria-label="Warrior Club KSA">
          <img class="brand-mark__img" src="./images/warrior-logo.png" alt="Warrior Club" width="44" height="42" />
          <span>
            <span class="brand-mark__title">WARRIOR CLUB</span>
            <span class="brand-mark__sub">${o?"سيهات · ملاكمة وفنون قتالية":"Saihat · Boxing & MMA"}</span>
          </span>
        </a>

        <nav class="nav-links" aria-label="${o?"التنقل الرئيسي":"Primary navigation"}">
          ${a}
        </nav>

        <div class="header-actions">
          <button type="button" id="lang-toggle-btn" class="lang-toggle" aria-label="${o?"Switch to English":"العربية"}">
            ${o?"EN":"عربي"}
          </button>
          <button type="button" id="header-trial-cta" class="btn btn--primary btn--sm" data-open-trial>
            ${s.gift}
            <span>${o?"3 أيام تجربة":"3-Day Trial"}</span>
          </button>
          <button type="button" id="mobile-menu-btn" class="menu-toggle" aria-expanded="false" aria-label="${o?"القائمة":"Menu"}">
            ${s.menu}
          </button>
        </div>
      </div>
    </header>

    <div id="mobile-drawer" class="mobile-drawer" aria-hidden="true">
      ${a}
      <div class="mobile-drawer__actions">
        <button type="button" class="btn btn--primary btn--full" data-open-trial>
          ${s.gift}
          <span>${o?"احصل على 3 أيام تجربة مجاناً":"Claim 3-Day Free Trial"}</span>
        </button>
        <a class="btn btn--whatsapp btn--full" href="${c.LINKS.whatsapp}" target="_blank" rel="noopener noreferrer">
          ${s.whatsapp}
          <span>${o?"واتساب النادي":"WhatsApp Club"}</span>
        </a>
      </div>
    </div>
  `}function O(t){const e=t==="ar";return`
    <footer class="site-footer">
      <div class="container">
        <div class="footer-top">
          <div style="max-width: 320px;">
            <a class="brand-mark" href="./index.html" style="margin-bottom: 12px;">
              <img class="brand-mark__img" src="./images/warrior-logo.png" alt="Warrior Club" width="42" height="40" />
              <span>
                <span class="brand-mark__title">WARRIOR CLUB</span>
                <span class="brand-mark__sub">${e?"سيهات · المنطقة الشرقية":"Saihat · Eastern Province"}</span>
              </span>
            </a>
            <p class="muted" style="margin: 0 0 14px; font-size: 0.86rem;">
              ${e?"ملاكمة · فنون قتالية مختلطة · مصارعة · BJJ No-Gi — رجال وأولاد فقط.":"Boxing · MMA · Wrestling · BJJ No-Gi — Men & Boys Only."}
            </p>
            ${N("sm")}
          </div>

          <div class="footer-cols">
            <div class="footer-col">
              <h3>${e?"الصفحات":"Pages"}</h3>
              <ul class="footer-list">
                ${S.map(o=>`<li><a href="${o.href}">${o.label[t]}</a></li>`).join("")}
              </ul>
            </div>

            <div class="footer-col">
              <h3>${e?"المنصات":"Social"}</h3>
              <ul class="footer-list">
                <li><a href="${c.LINKS.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                <li><a href="${c.LINKS.tiktok}" target="_blank" rel="noopener noreferrer">TikTok</a></li>
                <li><a href="${c.LINKS.snapchat}" target="_blank" rel="noopener noreferrer">Snapchat</a></li>
                <li><a href="${c.LINKS.memberVoice}" target="_blank" rel="noopener noreferrer">${e?"صوت المشترك":"Member Voice"}</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3>${e?"الموقع والأوقات":"Location & Hours"}</h3>
              <ul class="footer-list">
                <li><a href="${c.LINKS.location}" target="_blank" rel="noopener noreferrer">${e?"سيهات — خرائط قوقل":"Saihat — Google Maps"}</a></li>
                <li><a href="${c.LINKS.whatsapp}" target="_blank" rel="noopener noreferrer" class="ltr-isolate tabular-nums">${c.WHATSAPP_DISPLAY}</a></li>
                <li class="subtle" style="font-size: 0.84rem;">${e?"السبت–الخميس: 3:00م – 9:00م":"Sat–Thu: 3:00–9:00 PM"}</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} WARRIOR CLUB KSA</span>
          <span>${e?"متوفر الاشتراك عبر تابي وتمارا":"Tabby & Tamara Available"}</span>
        </div>
      </div>
    </footer>
  `}function K(t){const e=t==="ar";return`
    <div id="trial-modal-backdrop" class="modal-backdrop" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="trial-modal-title">
      <div class="modal-dialog">
        <button type="button" id="trial-modal-close" class="modal-close" aria-label="${e?"إغلاق":"Close"}">
          ${s.close}
        </button>

        <div id="trial-modal-body">
          <div class="offer-pill" style="margin-bottom: 12px;">
            ${s.gift}
            <span>${e?"عرض الزوار الجدد":"New Visitor Offer"}</span>
          </div>
          <h2 id="trial-modal-title" class="heading-md" style="margin-bottom: 8px;">
            ${e?"احصل على 3 أيام تجربة مجانية":"Get Your 3-Day Free Trial"}
          </h2>
          <p class="muted" style="margin: 0 0 20px; font-size: 0.9rem;">
            ${e?"سجّل اسمك وبريدك الإلكتروني لتفعيل التجربة في الملاكمة أو الفنون القتالية، ثم تواصل معنا مباشرة عبر واتساب لتأكيد أول حصة.":"Enter your name and email to unlock your 3-day trial in Boxing or MMA, then confirm your first session via WhatsApp."}
          </p>

          <form id="trial-popup-form" novalidate>
            <div style="display: flex; flex-direction: column; gap: 12px;">
              <div class="form-field">
                <label class="form-label" for="popup-name">${e?"الاسم الكامل *":"Full Name *"}</label>
                <input id="popup-name" name="name" type="text" class="form-input" required placeholder="${e?"الاسم الكامل":"Your full name"}" />
              </div>

              <div class="form-field">
                <label class="form-label" for="popup-email">${e?"البريد الإلكتروني *":"Email Address *"}</label>
                <input id="popup-email" name="email" type="email" class="form-input ltr-isolate" required placeholder="name@example.com" />
              </div>

              <div class="form-field">
                <label class="form-label" for="popup-program">${e?"البرنامج":"Program"}</label>
                <select id="popup-program" name="program" class="form-select">
                  <option value="${e?"الفنون القتالية (MMA)":"Martial Arts (MMA)"}">${e?"الفنون القتالية (MMA · مصارعة · BJJ)":"Martial Arts (MMA · Wrestling · BJJ)"}</option>
                  <option value="${e?"الملاكمة (Boxing)":"Boxing"}">${e?"الملاكمة (Boxing)":"Boxing"}</option>
                  <option value="${e?"الأطفال والناشئون (5–17)":"Kids & Youth (5–17)"}">${e?"الأطفال والناشئون (5–17 سنة)":"Kids & Youth (Ages 5–17)"}</option>
                  <option value="${e?"التدريب الشخصي":"Personal Training"}">${e?"التدريب الشخصي (1-on-1)":"Personal Training (1-on-1)"}</option>
                </select>
              </div>

              <div id="popup-error" class="form-error" aria-live="polite"></div>

              <button type="submit" id="popup-submit-btn" class="btn btn--primary btn--full">
                ${e?"تفعيل عرض الـ 3 أيام مجاناً":"Unlock 3-Day Free Trial"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div id="lightbox-backdrop" class="modal-backdrop" aria-hidden="true" role="dialog" aria-modal="true">
      <div class="modal-dialog lightbox-dialog">
        <button type="button" id="lightbox-close" class="modal-close" aria-label="${e?"إغلاق":"Close"}">
          ${s.close}
        </button>
        <img id="lightbox-img" src="" alt="" />
        <p id="lightbox-caption" class="muted" style="margin: 10px 4px 0; font-size: 0.88rem;"></p>
      </div>
    </div>
  `}let v=null;function U(t){const e=document.getElementById("lang-toggle-btn");e&&e.addEventListener("click",()=>E());const o=document.getElementById("mobile-menu-btn"),a=document.getElementById("mobile-drawer");o&&a&&o.addEventListener("click",()=>{const n=a.classList.toggle("is-open");a.setAttribute("aria-hidden",String(!n)),o.setAttribute("aria-expanded",String(n)),o.innerHTML=n?s.close:s.menu,document.body.style.overflow=n?"hidden":""}),document.querySelectorAll("[data-open-trial]").forEach(n=>{n.addEventListener("click",()=>{a&&a.classList.contains("is-open")&&(a.classList.remove("is-open"),o&&(o.innerHTML=s.menu)),A()})});const r=document.getElementById("trial-modal-backdrop"),i=document.getElementById("trial-modal-close");i&&i.addEventListener("click",x),r&&r.addEventListener("click",n=>{n.target===r&&x()});const d=document.getElementById("lightbox-backdrop"),g=document.getElementById("lightbox-close");g&&g.addEventListener("click",w),d&&d.addEventListener("click",n=>{n.target===d&&w()}),document.querySelectorAll("[data-lightbox-src]").forEach(n=>{n.addEventListener("click",()=>{R(n.getAttribute("data-lightbox-src"),n.getAttribute("data-lightbox-title"))})});const u=document.getElementById("trial-popup-form");if(u&&u.addEventListener("submit",async n=>{n.preventDefault();const l=f(),p=l==="ar",h=document.getElementById("popup-error"),m=u.name.value.trim(),b=u.email.value.trim(),$=u.program.value;if(!m||m.length<2){h.textContent=p?"يرجى إدخال اسمك الكامل.":"Please enter your full name.";return}if(!b||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b)){h.textContent=p?"يرجى إدخال بريد إلكتروني صحيح.":"Please enter a valid email address.";return}h.textContent="",await H({source:"trial_popup_3days",name:m,email:b,program:$,language:l});try{sessionStorage.setItem(k,"1")}catch{}const M=W({name:m,program:$,lang:l}),C=document.getElementById("trial-modal-body");C.innerHTML=`
        <div class="form-success-card">
          <h3 class="form-success-card__title">${s.check} <span>${p?"تم تسجيل طلبك بنجاح!":"Trial Request Recorded!"}</span></h3>
          <p class="muted" style="margin: 0; font-size: 0.92rem;">
            ${p?`شكراً يا <strong>${m}</strong>. اضغط أدناه للتواصل عبر واتساب بنص جاهز باسمك وتأكيد تجربة الـ 3 أيام المجانية:`:`Thank you, <strong>${m}</strong>. Tap below to message us on WhatsApp with your pre-filled 3-day trial request:`}
          </p>
          <a id="popup-whatsapp-cta" class="btn btn--whatsapp btn--full" href="${M}" target="_blank" rel="noopener noreferrer">
            ${s.whatsapp}
            <span>${p?"تواصل عبر واتساب (تجربة 3 أيام)":"Confirm 3-Day Trial on WhatsApp"}</span>
          </a>
        </div>
      `}),v&&clearTimeout(v),t!=="register"){let n=!1;try{n=sessionStorage.getItem(k)==="1"}catch{n=!1}n||(v=setTimeout(()=>{A()},6500))}}document.addEventListener("keydown",t=>{t.key==="Escape"&&(x(),w())});function F({pageId:t,titles:e,descriptions:o,renderContent:a,afterRender:r}){const i=document.getElementById("app-header"),d=document.getElementById("page-root"),g=document.getElementById("app-footer"),u=document.getElementById("app-modals");function n(l){e&&e[l]&&(document.title=e[l]);const p=document.querySelector('meta[name="description"]');p&&o&&o[l]&&p.setAttribute("content",o[l]),i.innerHTML=j(t,l),d.innerHTML=a(l),g.innerHTML=O(l),u.innerHTML=K(l),U(t),typeof r=="function"&&r(l)}n(f()),_(l=>n(l))}export{c as C,s as I,W as a,z as b,q as c,F as m,N as r,H as s};
