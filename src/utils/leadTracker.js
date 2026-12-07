import { LEADS_WEBHOOK_URL } from '../data/siteData';

const LEADS_STORAGE_KEY = 'zentro_pos_leads_v1';

/**
 * Silently records a demo/contact lead without showing any save button or popup.
 * - Includes source & plan in the WhatsApp/Email redirect message.
 * - Optionally sends to a free Google Apps Script / Sheet webhook if configured in siteData.js.
 * - Stores a local backup in localStorage.
 */
export function trackLeadSilently(lead) {
  const entry = {
    timestamp: new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }),
    name: lead.name || '',
    outlet: lead.outlet || '',
    phone: lead.phone || '',
    email: lead.email || '',
    city: lead.city || '',
    plan: lead.plan || 'Not Sure Yet',
    source: lead.source || 'Website',
    channel: lead.channel || 'WhatsApp',
  };

  try {
    const existing = JSON.parse(localStorage.getItem(LEADS_STORAGE_KEY) || '[]');
    existing.unshift(entry);
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(existing.slice(0, 500)));
  } catch {
    // Ignore storage quota errors
  }

  if (LEADS_WEBHOOK_URL) {
    try {
      const payload = JSON.stringify(entry);
      const sentByBeacon =
        typeof navigator !== 'undefined' &&
        typeof navigator.sendBeacon === 'function' &&
        navigator.sendBeacon(LEADS_WEBHOOK_URL, new Blob([payload], { type: 'text/plain;charset=utf-8' }));

      if (!sentByBeacon) {
        fetch(LEADS_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          keepalive: true,
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: payload,
        }).catch(() => {});
      }
    } catch {
      // Ignore network errors silently
    }
  }
}

export function downloadLocalLeadsCsv() {
  try {
    const rows = JSON.parse(localStorage.getItem(LEADS_STORAGE_KEY) || '[]');
    const headers = ['timestamp', 'name', 'outlet', 'phone', 'email', 'city', 'plan', 'source', 'channel'];
    const csvLines = [
      headers.join(','),
      ...rows.map((r) =>
        headers.map((h) => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(',')
      ),
    ];
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zentro-pos-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  } catch {
    // Ignore
  }
}
