export const fmtDate = (d) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const readMins = (text = '') => Math.max(1, Math.round(text.trim().split(/\s+/).length / 200));

// Accepts a full YouTube URL (watch, youtu.be, shorts, embed) or a bare 11-char id.
export const ytId = (s = '') => s.trim().match(/(?:v=|youtu\.be\/|embed\/|shorts\/|^)([\w-]{11})(?:[?&#/]|$)/)?.[1];

// Stable colour per title, for cards without a photo.
export const hue = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

// Coffee button shows once a payment method is set. On the dev server it always shows (as a preview).
export const coffeeOn = (s, dev = false) =>
  dev || [s.upiId, s.razorpayUrl, s.stripeUrl, s.paypalMe, s.buyMeACoffeeUrl].some(Boolean);

// UPI payment link (what UPI QR codes contain). The UPI ID stays unescaped: some apps reject "%40".
export const upiLink = ({ pa, pn = '', am, tn = '' }) => {
  if (!/^[\w.-]+@[\w.-]+$/.test(pa || '')) return null;
  const q = [`pa=${pa}`, pn && `pn=${encodeURIComponent(pn)}`, `am=${Number(am).toFixed(2)}`, 'cu=INR', tn && `tn=${encodeURIComponent(tn)}`];
  return 'upi://pay?' + q.filter(Boolean).join('&');
};

export const newest = (a, b) => b.data.date - a.data.date;
