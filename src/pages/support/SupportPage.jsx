import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import site from '../../config/site.json';
import { getFaq, getRelated } from '../../services/content.js';
import RelatedLinks from '../../components/RelatedLinks.jsx';
import { submitSupportRequest } from '../../services/support.js';
import usePageMeta from '../../hooks/usePageMeta.js';
import PageHeader from '../../components/PageHeader.jsx';
import Contact from '../../components/Contact.jsx';
import '../../styles/gc-launch.css';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY = { category: '', email: '', subject: '', message: '', website: '' };

function validate(v) {
  const e = {};
  if (!v.category) e.category = 'Choose what your request is about.';
  if (!EMAIL.test(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.';
  if (v.subject.trim().length < 3 || v.subject.length > 120) e.subject = 'Enter a subject between 3 and 120 characters.';
  if (v.message.trim().length < 20 || v.message.length > 4000) e.message = 'Enter a message between 20 and 4000 characters.';
  return e;
}

function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className="error" id={`${id}-err`}>{error}</p>}
    </div>
  );
}

export default function SupportPage() {
  usePageMeta({ title: 'Support', description: 'Help Center, FAQ and a contact form for Asternel support.', path: '/support' });
  const [params] = useSearchParams();
  const type = params.get('type');
  const product = params.get('product') === 'GC' ? 'GC' : '';
  const [v, setV] = useState({
    ...EMPTY,
    category: site.supportCategories.includes(type) ? type : '',
    subject: product ? 'GC 1.0.0 bug report' : ''
  });
  const [err, setErr] = useState({});
  const [state, setState] = useState('idle');
  const form = useRef(null);
  const on = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const a11y = (k) => ({ 'aria-invalid': !!err[k], 'aria-describedby': err[k] ? `${k}-err` : undefined });

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(v);
    setErr(found);
    setState('idle');
    const first = Object.keys(found)[0];
    if (first) { form.current.elements[first]?.focus(); return; }
    setState('sending');
    const r = await submitSupportRequest({ category: v.category, email: v.email.trim(), subject: v.subject.trim(), message: v.message.trim(), website: v.website });
    setState(r.ok ? 'sent' : r.reason === 'not-connected' ? 'not-connected' : 'failed');
    if (r.ok) setV(EMPTY);
  }

  return (
    <>
      <PageHeader title="Support" intro="Find answers, or contact Asternel about accounts, apps, games, tools, the OS, or a bug." />
      <div className="wrap">
        <section className="block" aria-labelledby="faq-h">
          <h2 id="faq-h">Help Center</h2>
          {getFaq().map((f) => (
            <details key={f.q} className="faq"><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
          <RelatedLinks as="h3" heading="Find help by area" headingId="sup-rel" items={getRelated(['directory-apps', 'directory-games', 'directory-tools', 'os-page', 'security', 'account-page'])} />
        </section>

        <section className="block gc-support-note" aria-labelledby="gc-support-h">
          <p className="eyebrow">GC · VERSION 1.0.0</p>
          <h2 id="gc-support-h">Testing GC? Tell us what needs fixing.</h2>
          <p>GC is preparing for its first public launch and is an early-stage app. If you find a bug, choose <strong>Bug report</strong> in the support form and include clear reproduction steps. Reports help us track and resolve issues.</p>
          <p className="muted-copy">Please avoid sharing passwords, authentication codes, private conversations or sensitive personal information.</p>
        </section>

        <section className="block gc-support-note" aria-labelledby="gc-known-h">
          <p className="eyebrow">GC · VERSION 1.0.0</p>
          <h2 id="gc-known-h">Known issues</h2>
          <p>No confirmed public issues have been published yet. Verified issues will be listed here with the affected version and current status. If you find a problem, please send a bug report using the form below.</p>
        </section>

        <section className="block" aria-labelledby="contact-h">
          <h2 id="contact-h">Contact support</h2>
          <p>Do not include passwords or payment details. Security vulnerabilities go through the Security Center, not this form.</p>
          {product === 'GC' && <p className="callout">GC 1.0.0 bug report. Include your device model, Android version, what you were doing, and the steps that reproduce the issue. Please do not include passwords, private messages or other sensitive information.</p>}
          <form ref={form} className="form" onSubmit={onSubmit} noValidate>
            <Field id="category" label="Request type" error={err.category}>
              <select id="category" name="category" value={v.category} onChange={on('category')} {...a11y('category')}>
                <option value="">Choose one</option>
                {site.supportCategories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field id="email" label="Your email" error={err.email}>
              <input id="email" name="email" type="email" autoComplete="email" value={v.email} onChange={on('email')} {...a11y('email')} />
            </Field>
            <Field id="subject" label="Subject" error={err.subject}>
              <input id="subject" name="subject" type="text" maxLength={120} value={v.subject} onChange={on('subject')} {...a11y('subject')} />
            </Field>
            <Field id="message" label="Message" error={err.message}>
              <textarea id="message" name="message" maxLength={4000} value={v.message} onChange={on('message')} placeholder={product === 'GC' ? 'Device model, Android version, steps to reproduce, expected result and what happened…' : 'Describe your question or issue…'} {...a11y('message')} />
            </Field>
            <div className="field" aria-hidden="true" style={{ position: 'absolute', left: '-10000px' }}>
              <label htmlFor="support-website">Leave this field empty</label>
              <input id="support-website" tabIndex="-1" autoComplete="off" value={v.website} onChange={on('website')} />
            </div>
            <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending...' : 'Send request'}</button>
          </form>
          <div role="status" className="form-status">
            {state === 'sent' && <p className="callout">Your request was sent.</p>}
            {state === 'not-connected' && <p className="callout">Support submissions are not connected yet, so nothing was sent. Your message is still in the form. Contact support directly at <Contact value={site.contacts.support} />.</p>}
            {state === 'failed' && <p className="callout">The request could not be sent. Check your connection and try again, or contact <Contact value={site.contacts.support} />.</p>}
          </div>
        </section>
      </div>
    </>
  );
}
