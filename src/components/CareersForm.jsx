import { useState } from 'react';

const EMAIL = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;
const EMPTY = { name: '', email: '', area: '', portfolio: '', message: '', website: '' };

export default function CareersForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const change = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.value }));
  const describedBy = (key) => ({
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? key + '-error' : undefined,
  });

  async function submit(event) {
    event.preventDefault();
    const next = {};
    if (values.name.trim().length < 2) next.name = 'Enter your name.';
    if (!EMAIL.test(values.email.trim())) next.email = 'Enter a valid email address.';
    if (!values.area) next.area = 'Choose an area of interest.';
    if (values.portfolio && !/^https:\\/\\//i.test(values.portfolio.trim())) next.portfolio = 'Use a full https:// link.';
    if (values.message.trim().length < 20 || values.message.length > 4000) next.message = 'Write between 20 and 4000 characters.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'careers', ...values, name: values.name.trim(), email: values.email.trim(), portfolio: values.portfolio.trim(), message: values.message.trim() }),
      });
      setStatus(response.ok ? 'sent' : 'failed');
      if (response.ok) setValues(EMPTY);
    } catch {
      setStatus('failed');
    }
  }

  return (
    <section className="block" aria-labelledby="careers-form-title">
      <h2 id="careers-form-title">Expression of interest</h2>
      <p>There are no active vacancies. You can use this form to introduce your interests for possible future opportunities. Please don't include sensitive personal information.</p>
      <form className="form" onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="career-name">Name</label>
          <input id="career-name" autoComplete="name" maxLength={100} value={values.name} onChange={change('name')} {...describedBy('name')} />
          {errors.name && <p className="error" id="name-error">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="career-email">Email</label>
          <input id="career-email" type="email" autoComplete="email" maxLength={254} value={values.email} onChange={change('email')} {...describedBy('email')} />
          {errors.email && <p className="error" id="email-error">{errors.email}</p>}
        </div>
        <div className="field">
          <label htmlFor="career-area">Area of interest</label>
          <select id="career-area" value={values.area} onChange={change('area')} {...describedBy('area')}>
            <option value="">Choose one</option>
            <option>Engineering</option>
            <option>Design</option>
            <option>Product</option>
            <option>Other</option>
          </select>
          {errors.area && <p className="error" id="area-error">{errors.area}</p>}
        </div>
        <div className="field">
          <label htmlFor="career-portfolio">Portfolio or project link (optional)</label>
          <input id="career-portfolio" type="url" maxLength={500} placeholder="https://" value={values.portfolio} onChange={change('portfolio')} {...describedBy('portfolio')} />
          {errors.portfolio && <p className="error" id="portfolio-error">{errors.portfolio}</p>}
        </div>
        <div className="field">
          <label htmlFor="career-message">Introduction</label>
          <textarea id="career-message" maxLength={4000} value={values.message} onChange={change('message')} {...describedBy('message')} />
          {errors.message && <p className="error" id="message-error">{errors.message}</p>}
        </div>
        <div className="field" aria-hidden="true" style={{ position: 'absolute', left: '-10000px' }}>
          <label htmlFor="career-website">Leave this field empty</label>
          <input id="career-website" tabIndex="-1" autoComplete="off" value={values.website} onChange={change('website')} />
        </div>
        <button className="btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send expression of interest'}</button>
      </form>
      <div role="status" className="form-status" aria-live="polite">
        {status === 'sent' && <p className="callout">Your expression of interest was sent.</p>}
        {status === 'failed' && <p className="callout">We couldn't send this message. Please try again later or email asternelcorporation@gmail.com.</p>}
      </div>
    </section>
  );
}
