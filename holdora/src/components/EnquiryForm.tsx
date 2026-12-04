import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { collections, products } from '../data/products';
import { submitEnquiry, validateEnquiry, type EnquiryErrors, type EnquiryInput } from '../lib/enquiry';

const empty: EnquiryInput = { name: '', phone: '', email: '', product: '', message: '' };

export function EnquiryForm({ defaultProduct = '' }: { defaultProduct?: string }) {
  const [values, setValues] = useState<EnquiryInput>({ ...empty, product: defaultProduct });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');

  const set = (k: keyof EnquiryInput) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validateEnquiry(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus('error');
      setServerError('Please correct the highlighted fields.');
      return;
    }
    setStatus('sending');
    setServerError('');
    try {
      await submitEnquiry(values);
      setStatus('success');
      setValues(empty);
    } catch {
      setStatus('error');
      setServerError('Something went wrong. Please try again in a moment.');
    }
  };

  const field = (id: keyof EnquiryInput) =>
    `w-full rounded-2xl border bg-white px-4 py-3 text-sm text-navy outline-none transition focus:border-royal focus:ring-4 focus:ring-royal/15 ${
      errors[id] ? 'border-red-400' : 'border-navy/12'
    }`;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-describedby="enquiry-status">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Customer name" id="name" error={errors.name}>
          <input id="name" className={field('name')} value={values.name} onChange={set('name')} autoComplete="name" />
        </Field>
        <Field label="Phone number" id="phone" error={errors.phone}>
          <input id="phone" type="tel" className={field('phone')} value={values.phone} onChange={set('phone')} autoComplete="tel" />
        </Field>
      </div>
      <Field label="Email" id="email" error={errors.email}>
        <input id="email" type="email" className={field('email')} value={values.email} onChange={set('email')} autoComplete="email" />
      </Field>
      <Field label="Product of interest" id="product" error={errors.product}>
        <select id="product" className={field('product')} value={values.product} onChange={set('product')}>
          <option value="">Select a product or collection</option>
          <optgroup label="Collections">
            {collections.map((c) => (
              <option key={c.slug} value={`Collection: ${c.name}`}>
                {c.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="Products">
            {products.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </optgroup>
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </Field>
      <Field label="Message" id="message" error={errors.message}>
        <textarea id="message" rows={5} className={field('message')} value={values.message} onChange={set('message')} />
      </Field>

      <div id="enquiry-status" role="status" aria-live="polite" className="min-h-[1.5rem] text-sm">
        {status === 'error' && serverError && <p className="font-medium text-red-600">{serverError}</p>}
        {status === 'success' && (
          <p className="rounded-2xl bg-emerald-50 px-4 py-3 font-medium text-emerald-800">
            Thanks, your enquiry has been validated. This is a demonstration form, so it has not been sent to an inbox.
            Connect a backend in <code className="text-xs">src/lib/enquiry.ts</code> to deliver enquiries.
          </p>
        )}
      </div>

      <button type="submit" disabled={status === 'sending'} className="btn-primary shine-btn disabled:opacity-60">
        {status === 'sending' ? 'Checking…' : 'Send enquiry'}
      </button>
    </form>
  );
}

function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
