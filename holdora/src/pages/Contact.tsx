import { useSearchParams } from 'react-router-dom';
import { PageHero, Reveal } from '../components/common';
import { EnquiryForm } from '../components/EnquiryForm';
import { contactLinks, site } from '../data/site';
import { products } from '../data/products';

export function Contact() {
  const [params] = useSearchParams();
  const requested = params.get('product') ?? '';
  // Only prefill with a known product or collection name.
  const known = products.some((p) => p.name === requested) || requested === 'Not sure yet';
  const defaultProduct = known ? requested : '';

  const channels = [
    { label: 'Phone', value: site.contact.phone, href: contactLinks.tel },
    { label: 'Email', value: site.contact.email, href: contactLinks.mailto },
    { label: 'WhatsApp', value: site.contact.whatsapp ? `+${site.contact.whatsapp.replace(/\D/g, '')}` : '', href: contactLinks.whatsapp },
    { label: 'Instagram', value: site.contact.instagram ? site.contact.instagram.replace(/^https?:\/\//, '') : '', href: contactLinks.instagram },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your next holder."
        body="Questions about a design, personalisation or a business enquiry? Send a message or reach out directly."
      />

      <section className="container-x grid gap-14 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="text-2xl font-bold text-navy">Reach HOLDORA</h2>
            <ul className="mt-8 divide-y divide-navy/10 rounded-3xl border border-navy/10 bg-white">
              {channels.map((c) => (
                <li key={c.label} className="flex items-center justify-between gap-4 px-6 py-5">
                  <span className="text-sm font-semibold text-navy">{c.label}</span>
                  {c.value && c.href ? (
                    <a
                      href={c.href}
                      target={c.label === 'Phone' || c.label === 'Email' ? undefined : '_blank'}
                      rel={c.label === 'Phone' || c.label === 'Email' ? undefined : 'noopener noreferrer'}
                      className="text-sm text-royal underline-offset-4 hover:underline"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <span className="text-sm text-navy/45">To be confirmed</span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-navy/55">
              Contact details are added once verified. Until then, the enquiry form is the best way to reach us.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <div className="rounded-[2rem] border border-navy/10 bg-white p-8 shadow-[0_30px_60px_-40px_rgba(10,26,79,0.3)] sm:p-10">
              <h2 className="text-2xl font-bold text-navy">Send an enquiry</h2>
              <p className="mt-2 text-sm text-navy/60">All fields are checked before your enquiry is submitted.</p>
              <div className="mt-8">
                <EnquiryForm defaultProduct={defaultProduct} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
