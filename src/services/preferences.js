const CONSENT_KEY = 'asternel.consent.v1';
const THEME_KEY = 'asternel.theme';

export const CONSENT_CATEGORIES = [
  { id: 'essential', label: 'Essential', locked: true, inUse: true, desc: 'Records your consent choices on this device.' },
  { id: 'functional', label: 'Functional', locked: false, inUse: true, desc: 'Remembers your light or dark theme on this device.' },
  { id: 'analytics', label: 'Analytics', locked: false, inUse: false, desc: 'Not used. No analytics run on this site.' },
  { id: 'marketing', label: 'Marketing', locked: false, inUse: false, desc: 'Not used. No advertising or marketing trackers run on this site.' }
];

const read = () => { try { return JSON.parse(localStorage.getItem(CONSENT_KEY)) || {}; } catch { return {}; } };
const systemTheme = () => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

export const getConsent = () => ({ essential: true, functional: false, analytics: false, marketing: false, ...read() });
export const currentTheme = () => document.documentElement.dataset.theme || systemTheme();

export function setConsent(patch) {
  const next = { ...getConsent(), functional: !!patch.functional, updated: new Date().toISOString() };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
    if (next.functional) localStorage.setItem(THEME_KEY, currentTheme());
    else localStorage.removeItem(THEME_KEY);
  } catch { /* storage unavailable: choices apply for this session only */ }
  return next;
}

export function withdrawConsent() {
  try { localStorage.removeItem(CONSENT_KEY); localStorage.removeItem(THEME_KEY); } catch { /* ignore */ }
}

export function applyStoredTheme() {
  let t = null;
  try { if (getConsent().functional) t = localStorage.getItem(THEME_KEY); } catch { /* ignore */ }
  document.documentElement.dataset.theme = t || systemTheme();
}

export function toggleTheme() {
  const t = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  try { if (getConsent().functional) localStorage.setItem(THEME_KEY, t); } catch { /* ignore */ }
  return t;
}
