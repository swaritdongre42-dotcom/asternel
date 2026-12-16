import nodemailer from 'nodemailer';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SUPPORT_CATEGORIES = new Set([
  'Account help', 'App support', 'Game support', 'Tool support',
  'OS support', 'Bug report', 'Something else',
]);
const CAREER_AREAS = new Set(['Engineering', 'Design', 'Product', 'Other']);
const windows = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function rateLimited(ip) {
  const now = Date.now();
  for (const [key, entry] of windows) {
    if (now - entry.start >= WINDOW_MS) windows.delete(key);
  }
  const current = windows.get(ip);
  if (!current || now - current.start >= WINDOW_MS) {
    windows.set(ip, { start: now, count: 1 });
    return false;
  }
  current.count += 1;
  return current.count > MAX_REQUESTS;
}

function sendJson(res, status, body) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  return res.status(status).json(body);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (!origin || !host) return sendJson(res, 403, { error: 'Request origin not allowed.' });
  try {
    if (new URL(origin).host !== host) return sendJson(res, 403, { error: 'Request origin not allowed.' });
  } catch {
    return sendJson(res, 403, { error: 'Request origin not allowed.' });
  }

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > 12000) return sendJson(res, 413, { error: 'Request is too large.' });

  if (!req.headers['content-type']?.includes('application/json')) {
    return sendJson(res, 415, { error: 'JSON is required.' });
  }

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) return sendJson(res, 429, { error: 'Too many requests. Please try again later.' });

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  // Quietly accept honeypot submissions without sending email.
  if (text(body.website, 200)) return sendJson(res, 200, { ok: true });

  const kind = text(body.kind, 20);
  const email = text(body.email, 254).toLowerCase();
  const name = text(body.name, 100);
  const message = text(body.message, 4000);
  const subject = text(body.subject, 120);

  if (!EMAIL_RE.test(email) || /[\r\n]/.test(email)) {
    return sendJson(res, 400, { error: 'Enter a valid email address.' });
  }
  if (message.length < 20) return sendJson(res, 400, { error: 'Message must be at least 20 characters.' });

  let mailSubject;
  let details;

  if (kind === 'support') {
    const category = text(body.category, 40);
    if (!SUPPORT_CATEGORIES.has(category) || subject.length < 3) {
      return sendJson(res, 400, { error: 'Check the support category and subject.' });
    }
    mailSubject = '[Asternel Support] ' + subject.replace(/[\r\n]/g, ' ');
    details = 'Category: ' + category + '\nSubject: ' + subject + '\n\n' + message;
  } else if (kind === 'careers') {
    const area = text(body.area, 30);
    const portfolio = text(body.portfolio, 500);
    if (!name || !CAREER_AREAS.has(area)) {
      return sendJson(res, 400, { error: 'Enter your name and choose an area of interest.' });
    }
    if (portfolio && !/^https:\/\//i.test(portfolio)) {
      return sendJson(res, 400, { error: 'Portfolio links must start with https://.' });
    }
    mailSubject = '[Asternel Careers] Expression of interest - ' + area;
    details = 'Name: ' + name + '\nArea: ' + area + '\nPortfolio: ' + (portfolio || 'Not provided') + '\n\n' + message;
  } else {
    return sendJson(res, 400, { error: 'Unknown form type.' });
  }

  const user = process.env.ASTERNEL_EMAIL_USER;
  const pass = process.env.ASTERNEL_EMAIL_APP_PASSWORD;
  if (!user || !pass) return sendJson(res, 503, { error: 'Email service is not configured.' });

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
    });
    await transporter.sendMail({
      from: user,
      to: user,
      replyTo: email,
      subject: mailSubject,
      text: details + '\n\nReply to: ' + email,
    });
    return sendJson(res, 200, { ok: true });
  } catch (error) {
    console.error('Asternel contact email failed:', error?.message || 'Unknown mail error');
    return sendJson(res, 502, { error: 'Email could not be sent. Please try again later.' });
  }
}
