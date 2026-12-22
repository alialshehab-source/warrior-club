/**
 * ============================================================================
 * WARRIOR CLUB KSA — INTEGRATIONS & MAKE.COM WEBHOOK CONFIGURATION
 * ============================================================================
 * لربط الموقع بملف Google Sheets عبر Make.com لاحقاً:
 * 1. أنشئ Scenario في Make.com يبدأ بـ Webhooks -> Custom webhook ثم Google Sheets -> Add a Row.
 * 2. انسخ رابط الـ Webhook والصقه داخل MAKE_WEBHOOK_URL أدناه.
 * 3. مبدئياً (عندما يكون فارغاً)، يتم حفظ التسجيل محلياً بدون تحويل الزائر لأي صفحة خارجية
 *    ويظهر له فوراً زر التواصل عبر الواتساب برسالة جاهزة باسمه لطلب تجربة الـ 3 أيام.
 */

export const CLUB_CONFIG = {
  // Paste your Make.com Custom Webhook URL here when ready:
  // Example: 'https://hook.eu2.make.com/xxxxxxxxxxxxxxxxxxxx'
  MAKE_WEBHOOK_URL: '',

  // Verified official links from linktr.ee/warriorclub.ksa
  WHATSAPP_NUMBER: '966583159590',
  WHATSAPP_DISPLAY: '+966 58 315 9590',
  LINKS: {
    location: 'https://share.google/ZhbAzr9aHc2aWG8fP',
    whatsapp: 'https://wa.me/966583159590',
    instagram: 'https://www.instagram.com/warriorclub.ksa',
    tiktok: 'https://tiktok.com/@warriorclub.ksa',
    snapchat: 'https://www.snapchat.com/add/warriorclub.ksa',
    memberVoice: 'https://forms.gle/LgzKKg3yryFD1bJRA',
    linktree: 'https://linktr.ee/warriorclub.ksa',
  },
};

/**
 * Build a pre-filled WhatsApp URL with the visitor's name and 3-day trial interest.
 */
export function buildTrialWhatsAppUrl({ name, program, lang = 'ar' }) {
  const safeName = (name || '').trim();
  const safeProgram = (program || '').trim();

  const text =
    lang === 'en'
      ? `Hello Warrior Club, my name is ${safeName}. I am interested in claiming the 3-day free trial${safeProgram ? ` (${safeProgram})` : ''}.`
      : `السلام عليكم نادي وارير كلوب، أنا ${safeName} ومهتم بالحصول على تجربة الـ 3 أيام المجانية${safeProgram ? ` (${safeProgram})` : ''}.`;

  return `https://wa.me/${CLUB_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/**
 * Build a pre-filled WhatsApp URL for ordering a product from the Pro Shop (Option A).
 */
export function buildProductWhatsAppUrl({ productName, size, lang = 'ar' }) {
  const text =
    lang === 'en'
      ? `Hello Warrior Club, I would like to inquire/order from the club shop: ${productName}${size ? ` (Size: ${size})` : ''}.`
      : `السلام عليكم نادي وارير كلوب، أرغب بالاستفسار / طلب المنتج التالي من النادي: ${productName}${size ? ` (المقاس: ${size})` : ''}.`;

  return `https://wa.me/${CLUB_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/**
 * Build a pre-filled WhatsApp URL for membership or personal training inquiry.
 */
export function buildPlanWhatsAppUrl({ planTitle, lang = 'ar' }) {
  const text =
    lang === 'en'
      ? `Hello Warrior Club, I would like to inquire about subscribing to: ${planTitle}.`
      : `السلام عليكم نادي وارير كلوب، أرغب بالاشتراك والاستفسار عن: ${planTitle}.`;

  return `https://wa.me/${CLUB_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/**
 * Submit lead data from the 3-day trial popup or Register Interest page.
 * Sends to Make.com Webhook if configured; otherwise stores cleanly in localStorage
 * without redirecting away from the page.
 */
export async function submitLead(lead) {
  const payload = {
    ...lead,
    submittedAt: new Date().toISOString(),
    club: 'Warrior Club KSA',
  };

  // Always retain a local audit log for preview/testing
  try {
    const existing = JSON.parse(localStorage.getItem('warrior_club_leads') || '[]');
    existing.push(payload);
    localStorage.setItem('warrior_club_leads', JSON.stringify(existing));
  } catch {
    // Ignore storage quota errors
  }

  // Forward to Make.com -> Google Sheets once webhook URL is set
  if (CLUB_CONFIG.MAKE_WEBHOOK_URL) {
    try {
      await fetch(CLUB_CONFIG.MAKE_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch {
      // Keep confirmation smooth even if network blocks webhook during offline preview
    }
  }

  return payload;
}
