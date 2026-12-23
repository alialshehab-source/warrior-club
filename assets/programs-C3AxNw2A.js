import{m as $,I as l,r as g,b as m}from"./shell-BtVPFAqQ.js";import{a as v,P as y,C as f,S as A}from"./siteData-CQVUboEa.js";let d="mma",p="all",c="all";function h(e){const t=e==="ar",r=y[d],s=r.tiers.map(a=>{const b=a.id==="gold"?"tier-card--gold":a.id==="platinum"?"tier-card--platinum":"",o=t?`عضوية ${a.name.ar} (${a.duration.ar}) - ${r.label.ar} (3 أيام: ${a.price3} ر.س / 6 أيام: ${a.price6} ر.س)`:`${a.name.en} (${a.duration.en}) - ${r.label.en} (3d: ${a.price3} SAR / 6d: ${a.price6} SAR)`;return`
        <article class="tier-card ${b}">
          <div>
            <div class="tier-card__top">
              <span class="tier-card__name">
                <span class="tier-dot tier-dot--${a.id}"></span>
                <span>${a.name[e]}</span>
              </span>
              ${a.badge?`<span class="tier-popular">${a.badge[e]}</span>`:""}
            </div>
            <div class="subtle" style="font-size: 0.84rem; margin-top: 4px;">${a.duration[e]}</div>

            <div class="tier-prices" style="margin-top: 16px;">
              <div class="tier-price-row">
                <span class="tier-price-label">${l.calendar}<span>${t?"3 أيام (مرنة)":"3 Days (Flex)"}</span></span>
                <span class="tier-price-val">${a.price3.toLocaleString("en-US")} <small>${t?"ر.س":"SAR"}</small></span>
              </div>
              <div class="tier-price-row">
                <span class="tier-price-label">${l.flame}<span>${t?"6 أيام / أسبوع":"6 Days / Week"}</span></span>
                <span class="tier-price-val">${a.price6.toLocaleString("en-US")} <small>${t?"ر.س":"SAR"}</small></span>
              </div>
            </div>
          </div>

          <a class="btn btn--primary btn--full btn--sm" href="${m({planTitle:o,lang:e})}" target="_blank" rel="noopener noreferrer">
            ${l.whatsapp}
            <span>${t?"اشترك عبر واتساب":"Subscribe via WhatsApp"}</span>
          </a>
        </article>
      `}).join(""),i=f.find(a=>a.id===(d==="mma"?"raed":"islam")),n=`
    <article class="tier-card" style="background-color: var(--color-surface-soft);">
      <div>
        <div class="tier-card__top">
          <span class="tier-card__name">
            <span class="tier-dot tier-dot--pt"></span>
            <span>${t?"تدريب شخصي":"Personal 1-on-1"}</span>
          </span>
          <span class="tier-popular">${t?"حسب التنسيق":"Custom"}</span>
        </div>
        <div class="subtle" style="font-size: 0.84rem; margin-top: 4px;">${i.name[e]}</div>
        <div class="tier-prices" style="margin-top: 16px;">
          <div class="tier-price-row" style="background-color: var(--color-canvas);">
            <span class="tier-price-label">${l.award}<span>${t?"نظام خاص":"1-on-1 Track"}</span></span>
            <strong style="font-size: 0.84rem;">${t?"حسب التنسيق":"By Arrangement"}</strong>
          </div>
        </div>
      </div>
      <a class="btn btn--outline btn--full btn--sm" href="${m({planTitle:t?`التدريب الشخصي مع ${i.name.ar}`:`Personal Training with ${i.name.en}`,lang:e})}" target="_blank" rel="noopener noreferrer">
        ${l.whatsapp}
        <span>${t?"نسّق الآن":"Arrange Now"}</span>
      </a>
    </article>
  `;return s+n}function u(e){const t=e==="ar",r=A.filter(s=>(p==="all"||s.discipline===p)&&(c==="all"||s.ageGroup===c));return r.length?r.map(s=>`
      <tr>
        <td>
          <strong>${s.title[e]}</strong>
          <div class="subtle" style="font-size: 0.8rem;">${s.coach[e]}</div>
        </td>
        <td><span class="age-tag tabular-nums">${s.age[e]}</span></td>
        <td class="muted">${s.days[e]}</td>
        <td class="tabular-nums ltr-isolate" style="font-weight: 600;">${t?s.timeAr:s.time}</td>
        <td class="subtle" style="font-size: 0.84rem;">${s.frequency[e]}</td>
      </tr>
    `).join(""):`<tr><td colspan="5" class="subtle" style="padding: 24px 12px;">${t?"لا توجد حصص مطابقة للتصفية الحالية.":"No classes match this filter."}</td></tr>`}function x(e){const t=e==="ar",r=v[d];return`
    <section class="page-intro">
      <div class="container page-intro__inner">
        <div class="page-intro__copy">
          <div class="offer-pill" style="margin-bottom: 10px;">
            ${l.users}
            <span>${t?"رجال وأولاد فقط · من 5 إلى +18 سنة":"Men & Boys Only · Ages 5–18+"}</span>
          </div>
          <h1 class="display-xl">${t?"العضويات، محتوى الحصة، والجدول":"Memberships, Class Breakdown & Schedule"}</h1>
        </div>
        <button type="button" class="btn btn--primary" data-open-trial>
          ${l.gift}
          <span>${t?"احصل على 3 أيام تجربة":"3-Day Free Trial"}</span>
        </button>
      </div>
    </section>

    <!-- BLOCK 1: SWITCH + HORIZONTAL MEMBERSHIP CAROUSEL + TABBY/TAMARA LOGOS -->
    <section id="memberships" class="band band--tight" style="background-color: var(--color-surface-soft);">
      <div class="container">
        <div class="mode-bar">
          <div>
            <h2 class="heading-md">${t?"العضويات والاشتراكات":"Memberships"}</h2>
            <p class="subtle" style="margin: 4px 0 0; font-size: 0.86rem;">${t?"مسار 3 أيام مرنة حسب تفرغ المتدرب، أو مسار 6 أيام في الأسبوع.":"3 flexible days/week or 6 days/week."}</p>
          </div>
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px;">
            <div class="mode-switch" role="tablist">
              <button type="button" id="pricing-tab-mma" class="mode-switch__btn ${d==="mma"?"is-active":""}" data-prog-mode="mma">
                ${l.mma}<span>${t?"الفنون القتالية (MMA)":"MMA"}</span>
              </button>
              <button type="button" id="pricing-tab-boxing" class="mode-switch__btn ${d==="boxing"?"is-active":""}" data-prog-mode="boxing">
                ${l.boxing}<span>${t?"الملاكمة":"Boxing"}</span>
              </button>
            </div>
            <div class="carousel-controls">
              <button type="button" id="prog-prev" class="carousel-arrow" aria-label="${t?"السابق":"Prev"}">${t?l.chevronRight:l.chevronLeft}</button>
              <button type="button" id="prog-next" class="carousel-arrow" aria-label="${t?"التالي":"Next"}">${t?l.chevronLeft:l.chevronRight}</button>
            </div>
          </div>
        </div>

        <div id="prog-carousel" class="tier-carousel">
          ${h(e)}
        </div>

        <div class="bnpl-bar">
          <div class="bnpl-bar__text">
            ${l.check}
            <span>${t?"متوفر نظام الاشتراك بالتقسيط عبر تابي وتمارا:":"Flexible installments available via Tabby & Tamara:"}</span>
          </div>
          ${g("md")}
        </div>
      </div>
    </section>

    <!-- BLOCK 2: WHAT HAPPENS IN CLASS (DYNAMIC WITH SWITCH) -->
    <section class="band band--tight band--ruled">
      <div class="container">
        <h2 id="prog-class-heading" class="heading-md" style="margin-bottom: 16px;">${r.heading[e]}</h2>
        <div id="prog-class-steps" class="class-steps">
          ${r.steps.map(s=>`
            <div class="step-card">
              <div class="step-icon" aria-hidden="true">${l[s.icon]||l.check}</div>
              <div>
                <h3>${s.title[e]}</h3>
                <p>${s.desc[e]}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </section>

    <!-- BLOCK 3: FULL FILTERABLE TIMETABLE -->
    <section id="schedule" class="band band--tight band--ruled">
      <div class="container">
        <div class="hub-shell">
          <div class="hub-header">
            <div>
              <h2 class="heading-md">${t?"الجدول الأسبوعي الكامل لجميع الفئات":"Complete Weekly Timetable"}</h2>
              <p class="subtle" style="margin: 4px 0 0; font-size: 0.85rem;">${t?"السبت إلى الخميس · الجمعة راحة":"Sat – Thu · Friday closed"}</p>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 10px;">
              <div class="filter-pills">
                <button type="button" class="pill-btn ${p==="all"?"is-active":""}" data-disc-filter="all">${t?"الكل":"All"}</button>
                <button type="button" class="pill-btn ${p==="mma"?"is-active":""}" data-disc-filter="mma">${t?"فنون قتالية":"MMA"}</button>
                <button type="button" class="pill-btn ${p==="boxing"?"is-active":""}" data-disc-filter="boxing">${t?"ملاكمة":"Boxing"}</button>
              </div>
              <div class="filter-pills">
                <button type="button" class="pill-btn ${c==="all"?"is-active":""}" data-age-filter="all">${t?"كل الأعمار":"All Ages"}</button>
                <button type="button" class="pill-btn ${c==="kids"?"is-active":""}" data-age-filter="kids">5–10</button>
                <button type="button" class="pill-btn ${c==="youth"?"is-active":""}" data-age-filter="youth">9–17</button>
                <button type="button" class="pill-btn ${c==="adults"?"is-active":""}" data-age-filter="adults">18+</button>
              </div>
            </div>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${t?"الحصة والمدرب":"Class & Coach"}</th>
                  <th>${t?"الفئة العمرية":"Age"}</th>
                  <th>${t?"الأيام":"Days"}</th>
                  <th>${t?"الوقت":"Time"}</th>
                  <th>${t?"التكرار":"Track"}</th>
                </tr>
              </thead>
              <tbody id="schedule-tbody">
                ${u(e)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  `}function S(e){const t=document.getElementById("prog-carousel"),r=document.getElementById("prog-prev"),s=document.getElementById("prog-next");if(document.querySelectorAll("[data-prog-mode]").forEach(i=>{i.addEventListener("click",()=>{d=i.getAttribute("data-prog-mode"),document.querySelectorAll("[data-prog-mode]").forEach(o=>o.classList.toggle("is-active",o===i)),t&&(t.innerHTML=h(e),t.scrollTo({left:0,behavior:"smooth"}));const n=v[d],a=document.getElementById("prog-class-heading"),b=document.getElementById("prog-class-steps");a&&(a.textContent=n.heading[e]),b&&(b.innerHTML=n.steps.map(o=>`
          <div class="step-card">
            <div class="step-icon" aria-hidden="true">${l[o.icon]||l.check}</div>
            <div>
              <h3>${o.title[e]}</h3>
              <p>${o.desc[e]}</p>
            </div>
          </div>
        `).join(""))})}),t&&r&&s){const i=e==="ar"?-1:1;r.addEventListener("click",()=>t.scrollBy({left:-310*i,behavior:"smooth"})),s.addEventListener("click",()=>t.scrollBy({left:310*i,behavior:"smooth"}))}document.querySelectorAll("[data-disc-filter]").forEach(i=>{i.addEventListener("click",()=>{p=i.getAttribute("data-disc-filter"),document.querySelectorAll("[data-disc-filter]").forEach(a=>a.classList.toggle("is-active",a===i));const n=document.getElementById("schedule-tbody");n&&(n.innerHTML=u(e))})}),document.querySelectorAll("[data-age-filter]").forEach(i=>{i.addEventListener("click",()=>{c=i.getAttribute("data-age-filter"),document.querySelectorAll("[data-age-filter]").forEach(a=>a.classList.toggle("is-active",a===i));const n=document.getElementById("schedule-tbody");n&&(n.innerHTML=u(e))})})}$({pageId:"programs",titles:{ar:"الجدول والأسعار ومحتوى الحصة | وارير كلوب سيهات",en:"Schedule, Memberships & Class Breakdown | Warrior Club KSA"},descriptions:{ar:"عضويات الفنون القتالية والملاكمة مع تابي وتمارا، محتوى الحصص التفصيلي، والجدول الأسبوعي الكامل للفئات العمرية.",en:"MMA & Boxing memberships with Tabby & Tamara, class breakdowns, and full weekly timetable by age group."},renderContent:x,afterRender:S});
