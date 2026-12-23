import{m as t,C as i,I as n}from"./shell-BtVPFAqQ.js";import{F as o}from"./siteData-CQVUboEa.js";function p(s){const a=s==="ar";return`
    <section class="page-intro">
      <div class="container page-intro__inner">
        <div class="page-intro__copy">
          <h1 class="display-xl">${a?"الأسئلة الشائعة":"Frequently Asked Questions"}</h1>
          <p>${a?"إجابات مختصرة وواضحة قبل الحصة الأولى.":"Direct answers before your first session."}</p>
        </div>
        <a class="btn btn--whatsapp btn--sm" href="${i.LINKS.whatsapp}" target="_blank" rel="noopener noreferrer">
          ${n.whatsapp}
          <span>${a?"اسألنا على واتساب":"Ask on WhatsApp"}</span>
        </a>
      </div>
    </section>

    <section class="band band--tight">
      <div class="container">
        <div class="faq-list">
          ${o.map((e,r)=>`
            <details class="faq-item" ${r===0?"open":""}>
              <summary>
                <span>${e.q[s]}</span>
                ${n.plus}
              </summary>
              <div class="faq-item__answer">${e.a[s]}</div>
            </details>
          `).join("")}
        </div>
      </div>
    </section>
  `}t({pageId:"faq",titles:{ar:"الأسئلة الشائعة | وارير كلوب سيهات",en:"FAQ | Warrior Club KSA"},descriptions:{ar:"إجابات الأسئلة الشائعة حول نادي وارير كلوب سيهات.",en:"Frequently asked questions about Warrior Club Saihat."},renderContent:p});
