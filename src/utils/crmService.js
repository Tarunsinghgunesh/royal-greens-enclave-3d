export const CRM_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbyxj5bhgDNchUNPXn67xmBPNa2vFRwUupgJ26aQBGQtyByjxszQCRunecvboyza2ZDD/exec';

export const ADMIN_NOTIFICATION_EMAIL = 'tarunsinghgunesh@gmail.com';

const STORAGE_KEY = 'royal_greens_leads_crm';

/**
 * Compute approximate monthly EMI (85% LTV @ 8.6% p.a. for 15 yrs) from price in Lakhs
 */
export function formatBudgetWithEmi(priceLakhsInput) {
  const num = Number(String(priceLakhsInput ?? '').replace(/[^0-9.]/g, ''));
  const lakhs = Number.isFinite(num) && num > 0 ? num : 37.8;
  const principal = lakhs * 100000 * 0.85;
  const r = 8.6 / 12 / 100;
  const n = 180;
  const emi =
    Math.round(
      ((principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)) / 100
    ) * 100;
  return `₹${lakhs.toFixed(2)} L | EMI from ₹${emi.toLocaleString('en-IN')}/mo`;
}

/**
 * Format unit label cleanly e.g. "Plot 16 — 30x40 East Facing" or "Flat A-302 — 2BHK"
 */
export function formatUnitDescriptor(item, modeHint) {
  if (!item) return 'General Township Enquiry';
  const raw = item.kind && item.raw ? item.raw : item;
  const isPlot =
    modeHint === 'plots' || item.kind === 'plot' || Boolean(raw.plot_no && !raw.unit_no);

  if (isPlot) {
    const plotNo = raw.plot_no || item.unitNo || '16';
    const dim = `${raw.frontageNum || 30}x${raw.depthNum || 40}`;
    const facing = raw.facing || 'East';
    return `Plot ${plotNo} — ${dim} ${facing} Facing`;
  }
  const unitNo = raw.unit_no || item.unitNo || 'A-302';
  const bhk = raw.bhk || (raw.configType?.includes('3') ? '3BHK' : '2BHK');
  return `Flat ${unitNo} — ${bhk.replace(/\s+/g, '')}`;
}

/**
 * Send lead + optional Base64 PDF brochure directly to Google Apps Script CRM Webhook
 * using text/plain;charset=utf-8 (simple CORS request, no preflight).
 * Reads the real Apps Script JSON response when CORS allows, with no-cors fallback.
 */
export async function submitLeadToCrm({
  name,
  phone,
  email,
  actionType = 'Site Visit Enquiry',
  unit = 'General Enquiry',
  budget = 'Plots Starting ₹28.5 L* | EMI from ₹19,400/mo',
  pdfFileName = '',
  pdfBase64 = '',
  visitDate = '',
}) {
  const payload = {
    name: name || '',
    phone: phone || '',
    email: email || '',
    adminEmail: ADMIN_NOTIFICATION_EMAIL,
    actionType,
    unit,
    budget,
    pdfFileName,
    pdfBase64,
    visitDate,
    timestamp: new Date().toISOString(),
  };

  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    existing.unshift({
      ...payload,
      pdfBase64: pdfBase64 ? `[ATTACHED:${Math.round(pdfBase64.length / 1024)}KB]` : '',
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 80)));
  } catch {
    // Ignore storage quota errors
  }

  const bodyStr = JSON.stringify(payload);

  // Try standard CORS simple POST first so we can verify Apps Script's JSON status
  try {
    const res = await fetch(CRM_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: bodyStr,
    });
    const text = await res.text();
    try {
      const parsed = JSON.parse(text);
      if (parsed?.status === 'error') {
        return {
          ok: false,
          mode: 'webhook_error',
          error: parsed.message || 'Apps Script returned an error',
          payload,
        };
      }
      return { ok: true, mode: 'webhook', response: parsed, payload };
    } catch {
      return { ok: res.ok, mode: 'webhook', payload };
    }
  } catch {
    // Fallback to no-cors if redirect CORS is restricted in the user's browser
    try {
      await fetch(CRM_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: bodyStr,
      });
      return { ok: true, mode: 'no_cors_fallback', payload };
    } catch (err) {
      return {
        ok: false,
        mode: 'network_error',
        error: err?.message || 'Network request failed',
        payload,
      };
    }
  }
}
