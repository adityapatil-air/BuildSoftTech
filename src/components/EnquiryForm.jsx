'use client';

import React, { useEffect, useRef } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { submitEnquiry } from '../app/actions/enquiry';
import { FORMS } from '../data/forms';

const Field = ({ label, id, full, children }) => (
  <div className={`form-group${full ? ' full' : ''}`}>
    <label htmlFor={id}>{label}</label>
    {children}
  </div>
);

const Submit = ({ label }) => {
  const { pending } = useFormStatus();
  return <button className="button button-primary" type="submit" disabled={pending}>{pending ? 'Sending…' : label}</button>;
};

// variant: a key of FORMS in src/data/forms.js. defaults: starting values by field name
// ('topic', 'about', 'duration' …), used by the "Enquire" links around the site.
const EnquiryForm = ({ variant, title, options, defaults = {} }) => {
  const [state, action] = useFormState(submitEnquiry, null);
  const ref = useRef(null);
  useEffect(() => { if (state?.ok) ref.current?.reset(); }, [state]);
  const form = FORMS[variant];
  const topics = options || form.topics;
  const id = (name) => `${variant}-${name}`;

  return (
    <form ref={ref} action={action} className="paper-card relative rounded-xl p-6 sm:p-8">
      {title && <h2 className="mb-5 font-display text-2xl font-semibold tracking-tight">{title}</h2>}
      <input type="hidden" name="form" value={variant} />
      <div className="hp-field" aria-hidden="true"><label htmlFor={id('website')}>Website</label><input id={id('website')} name="company_website" tabIndex={-1} autoComplete="off" /></div>
      <div className="form-grid">
        <Field label="Full name" id={id('name')}><input className="form-input" id={id('name')} name="full_name" required autoComplete="name" /></Field>
        <Field label="Mobile / WhatsApp" id={id('mobile')}><input className="form-input" id={id('mobile')} name="mobile" type="tel" required autoComplete="tel" /></Field>
        <Field label="Email" id={id('email')}><input className="form-input" id={id('email')} name="email" type="email" required autoComplete="email" /></Field>
        <Field label={form.topicLabel} id={id('topic')}>
          <select className="form-select" id={id('topic')} name="topic" defaultValue={topics.includes(defaults.topic) ? defaults.topic : topics[0]}>
            {topics.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
        {form.fields.map((f) => (
          <Field key={f.name} label={f.label} id={id(f.name)} full={f.full}>
            {f.options ? (
              <select className="form-select" id={id(f.name)} name={f.name} defaultValue={f.options.includes(defaults[f.name]) ? defaults[f.name] : f.options[0]}>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input className="form-input" id={id(f.name)} name={f.name} type={f.type || 'text'} placeholder={f.placeholder} autoComplete={f.autoComplete} defaultValue={defaults[f.name] || ''} maxLength={160} />
            )}
          </Field>
        ))}
        <Field label={form.messageLabel} id={id('msg')} full>
          <textarea className="form-textarea" id={id('msg')} name="message" required={form.messageRequired} maxLength={3000} />
        </Field>
        <label className="form-consent full">
          <input type="checkbox" name="consent" value="Yes" required />
          <span>I agree to be contacted by BuildSoftTech by phone, email or WhatsApp about this enquiry.</span>
        </label>
        <div className="full">
          <Submit label={form.submit} />
          {state?.message && <div className={`form-msg ${state.ok ? 'ok' : 'error'}`} role="status">{state.message}</div>}
        </div>
      </div>
    </form>
  );
};

export default EnquiryForm;
