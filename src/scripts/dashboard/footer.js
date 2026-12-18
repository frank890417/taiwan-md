import { lang, t } from './shared.js';

// ── Footer ──
function renderFooter(vitals) {
  const el = document.getElementById('dashboard-footer');
  if (!el) return;
  const d = new Date(vitals.lastUpdated || Date.now());
  let formatted;
  try {
    formatted = new Intl.DateTimeFormat(lang, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      numberingSystem: 'latn',
    }).format(d);
  } catch {
    formatted = d.toISOString().slice(0, 16).replace('T', ' ');
  }
  el.textContent = t('dashboard.footer.generated', { time: formatted });
}

export { renderFooter };
