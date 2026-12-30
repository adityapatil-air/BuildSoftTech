'use client';

import React, { Suspense, useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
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

const Form = ({ variant, title, options, defaults = {} }) => {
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
              <input className="form-input" id={id(f.name)} name={f.name} type={f.type || 'text'} placeholder={f.placeholder} autoComplete={f.autoComplete} defaultValue={defaults[f.name] || ''} maxLength={f.max || 160} />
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
          {state?.whatsapp && <a href={state.whatsapp} target="_blank" rel="noreferrer" className="button mt-4 bg-[#128c4a] text-white">Send it on WhatsApp too, for a faster reply</a>}
        </div>
      </div>
    </form>
  );
};

// Starting values from the "Enquire" links around the site, e.g. /patents?about=…&type=Design.
const fromQuery = {
  contact: (q) => ({ topic: q.service }),
  demo: (q) => ({ topic: q.course }),
  internship: (q, { plans = [] }) => {
    const chosen = String(plans.find((p) => p.name === q.plan)?.duration || '').toLowerCase();
    const durations = FORMS.internship.fields.find((f) => f.name === 'duration').options;
    return { topic: q.domain, duration: chosen && durations.find((d) => chosen.startsWith(d.split(' ')[0])) };
  },
  patent: (q) => ({ about: q.about, patent_type: q.type, topic: q.about ? 'Available opportunity' : undefined }),
};

const Prefilled = (props) => {
  const params = useSearchParams();
  const q = Object.fromEntries(params);
  const defaults = fromQuery[props.variant] ? fromQuery[props.variant](q, props) : { topic: q.topic, about: q.about };
  return <Form key={params.toString()} {...props} defaults={defaults} />;
};

// variant: a key of FORMS in src/data/forms.js. The page is cached for everyone, so the values
// from the address are filled in by the browser; until then the plain form shows.
const EnquiryForm = (props) => <Suspense fallback={<Form {...props} />}><Prefilled {...props} /></Suspense>;

export default EnquiryForm;
