export interface EnquiryInput {
  name: string;
  phone: string;
  email: string;
  product: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export function validateEnquiry(v: EnquiryInput): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name (at least 2 characters).';
  if (!/^[+()\-\s\d]{7,20}$/.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (!v.product) e.product = 'Please choose a product or collection.';
  if (v.message.trim().length < 10) e.message = 'Please write a short message (at least 10 characters).';
  return e;
}

/**
 * Demo submission. Nothing is sent to any inbox or server.
 * When a backend exists, replace the body with a fetch() to your endpoint and
 * keep the same return contract so the form's feedback logic stays unchanged.
 */
export async function submitEnquiry(_input: EnquiryInput): Promise<{ ok: true; mode: 'demo' }> {
  await new Promise((r) => setTimeout(r, 700));
  return { ok: true, mode: 'demo' };
}
