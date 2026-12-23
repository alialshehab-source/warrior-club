import{m as $,I as i,C as b,r as y,b as g}from"./shell-BtVPFAqQ.js";import{P as x,C as h,a as f,S as A}from"./siteData-CQVUboEa.js";let l="mma";function u(e){const a=e==="ar",n=x[l],c=n.tiers.map(t=>{const o=t.id==="gold"?"tier-card--gold":t.id==="platinum"?"tier-card--platinum":"",p=a?`عضوية ${t.name.ar} (${t.duration.ar}) - ${n.label.ar} (3 أيام: ${t.price3} ر.س / 6 أيام: ${t.price6} ر.س)`:`${t.name.en} Membership (${t.duration.en}) - ${n.label.en} (3d: ${t.price3} SAR / 6d: ${t.price6} SAR)`;return`
        <article class="tier-card ${o}">
          <div>
            <div class="tier-card__top">
              <span class="tier-card__name">
                <span class="tier-dot tier-dot--${t.id}"></span>
                <span>${t.name[e]}</span>
              </span>
              ${t.badge?`<span class="tier-popular">${t.badge[e]}</span>`:""}
            </div>
            <div class="subtle" style="font-size: 0.84rem; margin-top: 4px;">${t.duration[e]}</div>

            <div class="tier-prices" style="margin-top: 16px;">
              <div class="tier-price-row">
                <span class="tier-price-label">${i.calendar}<span>${a?"3 أيام (مرنة)":"3 Days (Flex)"}</span></span>
                <span class="tier-price-val">${t.price3.toLocaleString("en-US")} <small>${a?"ر.س":"SAR"}</small></span>
              </div>
              <div class="tier-price-row">
                <span class="tier-price-label">${i.flame}<span>${a?"6 أيام / أسبوع":"6 Days / Week"}</span></span>
                <span class="tier-price-val">${t.price6.toLocaleString("en-US")} <small>${a?"ر.س":"SAR"}</small></span>
              </div>
            </div>

            <ul class="tier-meta-list" style="margin-top: 14px;">
              <li>${i.check}<span>${a?"تحديد أيام مسار الـ 3 أيام حسب تفرغك":"Pick your 3 days freely each week"}</span></li>
              <li>${i.check}<span>${a?"متاح التقسيط عبر تابي وتمارا":"Tabby & Tamara installments available"}</span></li>
            </ul>
          </div>

          <a class="btn btn--primary btn--full btn--sm" href="${g({planTitle:p,lang:e})}" target="_blank" rel="noopener noreferrer">
            ${i.whatsapp}
            <span>${a?"اشترك في هذه العضوية":"Join This Plan"}</span>
          </a>
        </article>
      `}).join(""),d=h.find(t=>t.id===(l==="mma"?"raed":"islam")),s=a?`التدريب الشخصي في ${l==="mma"?"الفنون القتالية مع كابتن رائد الجازي":"الملاكمة مع كابتن إسلام الأمير"}`:`Personal Training in ${l==="mma"?"MMA with Coach Raed Al-Jazi":"Boxing with Coach Islam Al-Amir"}`,r=`
    <article class="tier-card" style="background-color: var(--color-surface-soft);">
      <div>
        <div class="tier-card__top">
          <span class="tier-card__name">
            <span class="tier-dot tier-dot--pt"></span>
            <span>${a?"تدريب شخصي":"Personal 1-on-1"}</span>
          </span>
          <span class="tier-popular">${a?"مخصّص":"Custom"}</span>
        </div>
        <div class="subtle" style="font-size: 0.84rem; margin-top: 4px;">${d.name[e]}</div>

        <div class="tier-prices" style="margin-top: 16px;">
          <div class="tier-price-row" style="background-color: var(--color-canvas);">
            <span class="tier-price-label">${i.award}<span>${a?"التفاصيل والجدول":"Pricing & Times"}</span></span>
            <strong style="font-size: 0.86rem;">${a?"حسب التنسيق":"By Arrangement"}</strong>
          </div>
        </div>

        <ul class="tier-meta-list" style="margin-top: 14px;">
          <li>${i.check}<span>${a?"حصص فردية مصممة لهدفك ومستواك":"1-on-1 sessions tailored to your goals"}</span></li>
          <li>${i.check}<span>${a?"بالتنسيق المباشر مع النادي أو المدرب":"Scheduled directly with club or coach"}</span></li>
        </ul>
      </div>

      <a class="btn btn--outline btn--full btn--sm" href="${g({planTitle:s,lang:e})}" target="_blank" rel="noopener noreferrer">
        ${i.whatsapp}
        <span>${a?"نسّق للتدريب الشخصي":"Arrange 1-on-1"}</span>
      </a>
    </article>
  `;return c+r}function v(e){const a=e==="ar",n=f[l],c=h.find(s=>s.id===n.coachId),d=A.filter(s=>s.discipline===l);return`
    <div style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; margin-bottom: 22px;">
      <div style="max-width: 680px;">
        <h2 class="heading-lg">${n.heading[e]}</h2>
        <p class="muted" style="margin: 8px 0 0; font-size: 0.96rem;">${n.sub[e]}</p>
      </div>
      <span class="offer-pill" style="margin: 0;">
        ${i.clock}
        <span>${n.duration[e]}</span>
      </span>
    </div>

    <div class="class-showcase">
      <div class="class-steps">
        ${n.steps.map(s=>`
          <div class="step-card">
            <div class="step-icon" aria-hidden="true">${i[s.icon]||i.check}</div>
            <div>
              <h3>${s.title[e]}</h3>
              <p>${s.desc[e]}</p>
            </div>
          </div>
        `).join("")}
      </div>

      <aside class="class-side-card">
        <div class="class-side-card__img" data-lightbox-src="${n.image}" data-lightbox-title="${n.heading[e]}" role="button" tabindex="0">
          <img src="${n.image}" alt="${n.heading[e]}" />
        </div>
        <div class="class-side-card__body">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong style="font-size: 1rem;">${c.name[e]}</strong>
            <span class="coach-mini__role">${l==="mma"?a?"مدرب الفنون القتالية":"MMA Head Coach":a?"مدرب الملاكمة":"Boxing Head Coach"}</span>
          </div>
          <p class="muted" style="margin: 6px 0 0; font-size: 0.84rem; line-height: 1.55;">${c.bio[e]}</p>

          <ul class="mini-schedule">
            ${d.map(s=>`
              <li>
                <span class="mini-schedule__slot">
                  ${i.users}
                  <span class="tabular-nums">${s.age[e]}</span>
                </span>
                <span class="subtle">${s.days[e]}</span>
                <span class="tabular-nums ltr-isolate" style="font-weight: 600;">${a?s.timeAr:s.time}</span>
              </li>
            `).join("")}
          </ul>

          <div style="margin-top: 14px; display: flex; justify-content: space-between; align-items: center; gap: 10px;">
            <a class="text-link" href="./programs.html">${a?"الجدول الأسبوعي الكامل":"Full Weekly Timetable"}</a>
            <button type="button" class="btn btn--primary btn--sm" data-open-trial>${a?"جرب الحصة مجاناً":"Try Free Class"}</button>
          </div>
        </div>
      </aside>
    </div>
  `}function C(e){const a=e==="ar";return`
    <!-- 1. FIRST THING ON PAGE: 3-DAY FREE TRIAL OFFER -->
    <section class="trial-hero">
      <div class="container">
        <div class="trial-hero__grid">
          <div>
            <div class="offer-pill">
              ${i.gift}
              <span>${a?"عرض الزوار الجدد · نادي وارير كلوب سيهات":"New Visitor Offer · Warrior Club Saihat"}</span>
            </div>

            <h1 class="display-xl">
              ${a?"احصل على 3 أيام تجربة مجانية.":"Get Your 3-Day Free Trial."}
            </h1>

            <p class="lead" style="margin-top: 14px;">
              ${a?"جرّب حصص الفنون القتالية المختلطة (MMA) أو الملاكمة في سيهات قبل الاشتراك — بيئة منظمة للرجال والأولاد من عمر 5 حتى +18 سنة.":"Experience MMA or Boxing sessions in Saihat before joining — structured men & boys classes from ages 5 through 18+."}
            </p>

            <div class="editorial-hero__actions" style="margin-top: 24px;">
              <button type="button" id="hero-trial-cta" class="btn btn--primary" data-open-trial>
                ${i.gift}
                <span>${a?"احجز الـ 3 أيام مجاناً الآن":"Claim 3 Free Days Now"}</span>
              </button>
              <a class="btn btn--soft" href="#memberships">
                ${a?"استعرض العضويات":"Explore Memberships"}
              </a>
            </div>

            <div class="trial-hero__points">
              <span class="inline-point">${i.users}<span>${a?"رجال وأولاد فقط (5 – +18)":"Men & Boys (5–18+)"}</span></span>
              <span class="inline-point">${i.shield}<span>${a?"مناسب للمبتدئين والمتقدمين":"Beginners Welcome"}</span></span>
              <span class="inline-point">${i.mapPin}<span>${a?"سيهات · المنطقة الشرقية":"Saihat, Eastern Province"}</span></span>
            </div>
          </div>

          <div class="trial-hero__media" data-lightbox-src="./images/hero-arena.jpg" data-lightbox-title="${a?"صالة نادي وارير كلوب — سيهات":"Warrior Club Arena — Saihat"}" role="button" tabindex="0">
            <img src="./images/hero-arena.jpg" alt="${a?"صالة وارير كلوب سيهات":"Warrior Club Arena"}" />
            <span class="stage-chip">${a?"WARRIOR CLUB · سيهات":"WARRIOR CLUB · SAIHAT"}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. RIGHT AFTER OFFER: MMA <-> BOXING SWITCH + HORIZONTAL MEMBERSHIP CAROUSEL + TABBY/TAMARA LOGOS -->
    <section id="memberships" class="band band--tight band--ruled" style="background-color: var(--color-surface-soft);">
      <div class="container">
        <div class="mode-bar">
          <div>
            <h2 class="heading-lg">${a?"العضويات والاشتراكات":"Club Memberships"}</h2>
            <p class="subtle" style="margin: 4px 0 0; font-size: 0.88rem;">
              ${a?"بدّل بين الفنون القتالية والملاكمة لتحديث العضويات ومحتوى الحصة والأوقات.":"Switch between MMA and Boxing to update plans, class breakdown, and schedule."}
            </p>
          </div>

          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px;">
            <div class="mode-switch" role="tablist" aria-label="${a?"اختيار الرياضة":"Choose Discipline"}">
              <button type="button" id="switch-mma" class="mode-switch__btn ${l==="mma"?"is-active":""}" data-mode-switch="mma" role="tab" aria-selected="${l==="mma"}">
                ${i.mma}
                <span>${a?"الفنون القتالية (MMA)":"MMA"}</span>
              </button>
              <button type="button" id="switch-boxing" class="mode-switch__btn ${l==="boxing"?"is-active":""}" data-mode-switch="boxing" role="tab" aria-selected="${l==="boxing"}">
                ${i.boxing}
                <span>${a?"الملاكمة":"Boxing"}</span>
              </button>
            </div>

            <div class="carousel-controls" aria-label="${a?"تحريك الكاروسيل":"Carousel navigation"}">
              <button type="button" id="carousel-prev" class="carousel-arrow" aria-label="${a?"السابق":"Previous"}">
                ${a?i.chevronRight:i.chevronLeft}
              </button>
              <button type="button" id="carousel-next" class="carousel-arrow" aria-label="${a?"التالي":"Next"}">
                ${a?i.chevronLeft:i.chevronRight}
              </button>
            </div>
          </div>
        </div>

        <div id="membership-carousel" class="tier-carousel" aria-live="polite">
          ${u(e)}
        </div>

        <!-- Official Styled Tabby & Tamara Logos -->
        <div class="bnpl-bar">
          <div class="bnpl-bar__text">
            ${i.check}
            <span>${a?"يتوفر نظام الاشتراك بالتقسيط المرن عبر تابي وتمارا:":"Flexible installment memberships available via Tabby & Tamara:"}</span>
          </div>
          ${y("md")}
        </div>
      </div>
    </section>

    <!-- 3. DYNAMIC CLASS BREAKDOWN ("وش نسوي في الحصة؟") WITH ICONS + COACH & SCHEDULE -->
    <section id="class-content" class="band band--tight band--ruled">
      <div class="container" id="dynamic-class-panel">
        ${v(e)}
      </div>
    </section>

    <!-- 4. COMPACT CLUB GALLERY & PRO SHOP BRIDGE -->
    <section class="band band--tight band--ruled">
      <div class="container">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; margin-bottom: 18px;">
          <h2 class="heading-md">${a?"أجواء النادي ومعدات التدريب":"Inside the Club & Pro Shop"}</h2>
          <div style="display: flex; flex-wrap: wrap; gap: 16px;">
            <a class="text-link" href="./store.html">${a?"تصفح المنتجات (قلافز وشنكار)":"Browse Pro Shop"}</a>
            <a class="text-link" href="${b.LINKS.instagram}" target="_blank" rel="noopener noreferrer">Instagram Reels</a>
            <a class="text-link" href="${b.LINKS.tiktok}" target="_blank" rel="noopener noreferrer">TikTok</a>
          </div>
        </div>

        <div class="photo-rail">
          <div class="photo-rail__tile" data-lightbox-src="./images/boxing-session.jpg" data-lightbox-title="${a?"الملاكمة — وارير كلوب":"Boxing — Warrior Club"}" role="button" tabindex="0">
            <img src="./images/boxing-session.jpg" alt="${a?"تدريب ملاكمة":"Boxing"}" loading="lazy" />
            <span class="stage-chip">${a?"الملاكمة":"Boxing"}</span>
          </div>
          <div class="photo-rail__tile" data-lightbox-src="./images/mma-grappling.jpg" data-lightbox-title="${a?"MMA والمصارعة والـ BJJ":"MMA, Wrestling & BJJ"}" role="button" tabindex="0">
            <img src="./images/mma-grappling.jpg" alt="${a?"فنون قتالية":"MMA"}" loading="lazy" />
            <span class="stage-chip">MMA · BJJ</span>
          </div>
          <div class="photo-rail__tile" data-lightbox-src="./images/kids-training.jpg" data-lightbox-title="${a?"برامج الأشبال والناشئين":"Kids & Youth Programs"}" role="button" tabindex="0">
            <img src="./images/kids-training.jpg" alt="${a?"الأشبال والناشئون":"Kids & Youth"}" loading="lazy" />
            <span class="stage-chip">${a?"الأشبال والناشئون":"Kids & Youth"}</span>
          </div>
          <a class="photo-rail__tile" href="./store.html" aria-label="${a?"متجر النادي":"Club Shop"}">
            <img src="./images/gear-gloves.jpg" alt="${a?"منتجات النادي":"Club Gear"}" loading="lazy" />
            <span class="stage-chip">${a?"منتجات النادي ←":"Club Shop →"}</span>
          </a>
        </div>
      </div>
    </section>
  `}function M(e){const a=document.getElementById("membership-carousel"),n=document.getElementById("carousel-prev"),c=document.getElementById("carousel-next");function d(){document.querySelectorAll("#dynamic-class-panel [data-open-trial]").forEach(s=>{s.addEventListener("click",()=>{const r=document.getElementById("header-trial-cta");r&&r.click()})}),document.querySelectorAll("#dynamic-class-panel [data-lightbox-src]").forEach(s=>{s.addEventListener("click",()=>{const r=document.getElementById("lightbox-img"),t=document.getElementById("lightbox-caption"),o=document.getElementById("lightbox-backdrop");r&&o&&(r.src=s.getAttribute("data-lightbox-src"),t&&(t.textContent=s.getAttribute("data-lightbox-title")||""),o.classList.add("is-open"),o.setAttribute("aria-hidden","false"))})})}if(document.querySelectorAll("[data-mode-switch]").forEach(s=>{s.addEventListener("click",()=>{const r=s.getAttribute("data-mode-switch");if(r===l)return;l=r,document.querySelectorAll("[data-mode-switch]").forEach(p=>{const m=p.getAttribute("data-mode-switch")===l;p.classList.toggle("is-active",m),p.setAttribute("aria-selected",String(m))});const t=document.getElementById("membership-carousel");t&&(t.innerHTML=u(e),t.scrollTo({left:0,behavior:"smooth"}));const o=document.getElementById("dynamic-class-panel");o&&(o.innerHTML=v(e),d())})}),a&&n&&c){const s=e==="ar"?-1:1;n.addEventListener("click",()=>{a.scrollBy({left:-310*s,behavior:"smooth"})}),c.addEventListener("click",()=>{a.scrollBy({left:310*s,behavior:"smooth"})})}d()}$({pageId:"home",titles:{ar:"نادي وارير كلوب سيهات | احصل على 3 أيام تجربة مجانية في MMA والملاكمة",en:"Warrior Club KSA | 3-Day Free Trial in MMA & Boxing (Saihat)"},descriptions:{ar:"احصل على 3 أيام تجربة مجانية في نادي وارير كلوب سيهات — عضويات الفنون القتالية والملاكمة مع تابي وتمارا ومحتوى الحصص التفصيلي.",en:"Claim your 3-day free trial at Warrior Club Saihat — MMA & Boxing memberships with Tabby & Tamara and structured class programs."},renderContent:C,afterRender:M});
