/**
 * Bilingual AR (RTL) / EN (LTR) State Manager
 */

const STORAGE_KEY = 'warrior_club_lang';
const listeners = new Set();

export function getLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // fallback to default
  }
  return 'ar';
}

export function applyDocumentLang(lang) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

export function setLang(lang) {
  const normalized = lang === 'en' ? 'en' : 'ar';
  try {
    localStorage.setItem(STORAGE_KEY, normalized);
  } catch {
    // ignore
  }
  applyDocumentLang(normalized);
  listeners.forEach((fn) => fn(normalized));
}

export function toggleLang() {
  setLang(getLang() === 'ar' ? 'en' : 'ar');
}

export function onLangChange(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

/**
 * Helper to pick localized text from { ar, en } object.
 */
export function t(obj, lang = getLang()) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] ?? obj.ar ?? '';
}

// Initialize document direction immediately upon module load
applyDocumentLang(getLang());
