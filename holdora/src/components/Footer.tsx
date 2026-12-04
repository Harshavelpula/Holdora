import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { contactLinks, site } from '../data/site';

export function Footer() {
  const year = new Date().getFullYear();
  const social = [
    { label: 'Instagram', href: contactLinks.instagram },
    { label: 'WhatsApp', href: contactLinks.whatsapp },
  ].filter((s) => s.href);

  return (
    <footer className="relative mt-24 overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 grain opacity-[0.08]" aria-hidden="true" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="rounded-2xl bg-white/95 px-4 py-3 inline-flex">
            <Logo className="h-10 w-auto" />
          </div>
          <p className="mt-6 max-w-sm font-display text-2xl font-semibold leading-snug">{site.tagline}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">{site.description}</p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-4 md:grid-cols-2">
          <FooterCol
            title="Explore"
            links={[
              { to: '/shop', label: 'Shop All' },
              { to: '/collections', label: 'Collections' },
              { to: '/technology', label: '3D Printing' },
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              { to: '/about', label: 'About Us' },
              { to: '/contact', label: 'Contact' },
            ]}
          />
        </nav>

        <div className="md:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-sky">Connect</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white/80 transition hover:text-sky">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <Link to="/contact" className="text-white/80 transition hover:text-sky">
                Business enquiries
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-x relative flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:justify-between">
        <p>© {year} HOLDORA. All rights reserved.</p>
        <p>Demonstration storefront. Prices and specifications are sample data.</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-sky">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="text-white/80 transition hover:text-sky">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
