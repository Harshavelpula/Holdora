import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { PageHero, Reveal, SectionHeading } from '../components/common';

const steps = [
  {
    n: '01',
    title: 'Concept Design',
    body: 'Original product concepts are developed using CAD software.',
    visual: <CadVisual />,
    caption: 'CAD product modelling',
  },
  {
    n: '02',
    title: '3D Modelling',
    body: 'Products are designed with accurate dimensions and functional features.',
    visual: <ModelVisual />,
    caption: 'Dimensioned, functional digital model',
  },
  {
    n: '03',
    title: '3D Printing',
    body: 'Digital models are transformed into physical products using additive manufacturing technology.',
    visual: <PrinterVisual />,
    caption: '3D printer in operation (illustration)',
  },
  {
    n: '04',
    title: 'Finishing and Assembly',
    body: 'Printed components are finished and assembled where necessary.',
    visual: <PartsVisual />,
    caption: 'Printed components (illustration)',
  },
  {
    n: '05',
    title: 'Final Product',
    body: 'A creative, functional ID card holder is ready to be showcased.',
    visual: <FinalVisual />,
    caption: 'Finished ID card holder (concept)',
  },
];

export function Technology() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <>
      <PageHero
        eyebrow="3D Printing Technology"
        title="From Digital Design to Real-World Creation."
        body="HOLDORA uses 3D printing technology to manufacture its innovative ID card holders. Here is how an idea becomes a product."
      />

      <section className="container-x py-24 lg:py-32">
        <div ref={ref} className="relative mx-auto max-w-5xl">
          {/* progress rail */}
          <div className="absolute left-5 top-2 bottom-2 w-px bg-navy/10 md:left-1/2" aria-hidden="true">
            <motion.div style={{ height: reduce ? '100%' : height }} className="w-px bg-gradient-to-b from-royal to-sky" />
          </div>

          <ol className="space-y-24">
            {steps.map((s, i) => {
              const right = i % 2 === 1;
              return (
                <li key={s.n} className="relative grid items-center gap-8 md:grid-cols-2">
                  <span className="absolute left-5 top-2 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full bg-navy font-display text-xs font-bold text-white ring-8 ring-white md:left-1/2">
                    {s.n}
                  </span>
                  <Reveal className={`pl-16 md:pl-0 ${right ? 'md:order-2 md:pl-16' : 'md:pr-16 md:text-right'}`}>
                    <p className="eyebrow mb-3">Step {s.n}</p>
                    <h2 className="text-3xl font-bold text-navy">{s.title}</h2>
                    <p className="mt-4 text-base leading-relaxed text-navy/65">{s.body}</p>
                  </Reveal>
                  <Reveal delay={0.1} className={`pl-16 md:pl-0 ${right ? 'md:order-1 md:pr-16' : 'md:pl-16'}`}>
                    <figure className="overflow-hidden rounded-[2rem] border border-navy/8 bg-mist p-6">
                      <div className="aspect-[4/3] w-full">{s.visual}</div>
                      <figcaption className="mt-3 text-center text-xs font-medium text-navy/50">{s.caption}</figcaption>
                    </figure>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="bg-navy py-24 text-white lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Why 3D printing" title="Digital precision, creative freedom." />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {[
              ['Creative freedom', 'Unusual, sculpted and faceted forms are easier to explore in a digital model first.'],
              ['Repeatable process', 'A digital file can be refined and printed again, so designs evolve with each iteration.'],
              ['Customisation-ready', 'Digital workflows make personalised variants practical. Availability is confirmed per enquiry.'],
              ['Original concepts', 'Each product starts as an original concept developed with CAD software.'],
            ].map(([t, d]) => (
              <Reveal key={t}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-7">
                  <h3 className="text-lg font-semibold">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-3xl font-bold text-navy sm:text-4xl">See the process in finished products.</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/shop" className="btn-primary shine-btn">Explore Collection</Link>
            <Link to="/contact" className="btn-ghost">Ask a question</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

/* ---------- Concept illustrations (SVG, no photography claims) ---------- */
function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={label}>
      <defs>
        <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3F6FB" />
          <stop offset="1" stopColor="#DCE7FB" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#tg)" />
      {children}
    </svg>
  );
}

function CadVisual() {
  return (
    <Frame label="CAD workspace showing a holder outline with dimension lines">
      <g stroke="#2F6BFF" strokeWidth="1" opacity="0.25">
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="300" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 40} x2="400" y2={i * 40} />
        ))}
      </g>
      <rect x="110" y="70" width="180" height="120" rx="22" fill="none" stroke="#0A1A4F" strokeWidth="3" />
      <rect x="140" y="105" width="120" height="70" rx="8" fill="none" stroke="#2F6BFF" strokeWidth="2" strokeDasharray="5 4" />
      <line x1="110" y1="210" x2="290" y2="210" stroke="#0A1A4F" strokeWidth="1.5" />
      <text x="200" y="232" textAnchor="middle" fontSize="13" fill="#0A1A4F" fontFamily="Inter, sans-serif">86 mm</text>
      <line x1="310" y1="70" x2="310" y2="190" stroke="#0A1A4F" strokeWidth="1.5" />
      <text x="326" y="134" fontSize="13" fill="#0A1A4F" fontFamily="Inter, sans-serif">54 mm</text>
    </Frame>
  );
}

function ModelVisual() {
  return (
    <Frame label="Isometric digital model of a card holder">
      <g transform="translate(200 150)">
        <polygon points="-90,-30 0,-60 90,-30 0,0" fill="#8EC5FF" />
        <polygon points="-90,-30 0,0 0,60 -90,30" fill="#2F6BFF" />
        <polygon points="90,-30 0,0 0,60 90,30" fill="#1F4FD8" />
        <polygon points="-40,-35 0,-50 40,-35 0,-20" fill="#F3F6FB" opacity="0.9" />
      </g>
    </Frame>
  );
}

function PrinterVisual() {
  return (
    <Frame label="Illustration of a 3D printer building a part layer by layer">
      <rect x="90" y="40" width="220" height="200" rx="12" fill="#0A1A4F" opacity="0.9" />
      <rect x="120" y="70" width="160" height="110" rx="6" fill="#060F33" stroke="#2F6BFF" strokeWidth="2" />
      <line x1="200" y1="40" x2="200" y2="70" stroke="#C9CED8" strokeWidth="4" />
      <rect x="170" y="62" width="60" height="14" rx="4" fill="#C9CED8" />
      <g fill="#2F6BFF">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="170" y={150 - i * 10} width="60" height="8" rx="3" opacity={0.5 + i * 0.15} />
        ))}
      </g>
      <rect x="110" y="200" width="180" height="14" rx="4" fill="#C9CED8" />
    </Frame>
  );
}

function PartsVisual() {
  return (
    <Frame label="Several printed holder components laid out">
      <rect x="60" y="90" width="120" height="90" rx="20" fill="#2F6BFF" />
      <rect x="200" y="100" width="130" height="70" rx="16" fill="#8EC5FF" />
      <rect x="150" y="190" width="100" height="36" rx="10" fill="#0A1A4F" />
      <circle cx="120" cy="60" r="10" fill="none" stroke="#0A1A4F" strokeWidth="3" />
    </Frame>
  );
}

function FinalVisual() {
  return (
    <Frame label="Finished ID card holder with card inserted">
      <g transform="translate(200 150) rotate(-6)">
        <rect x="-95" y="-70" width="190" height="140" rx="30" fill="#2F6BFF" />
        <rect x="-70" y="-30" width="140" height="84" rx="10" fill="#FFFFFF" />
        <rect x="-56" y="-14" width="48" height="8" rx="4" fill="#0A1A4F" />
        <rect x="-56" y="2" width="90" height="5" rx="2.5" fill="#0A1A4F" opacity="0.3" />
        <circle cx="45" cy="20" r="12" fill="#FFD166" />
        <rect x="-14" y="-62" width="28" height="9" rx="4.5" fill="#0A1A4F" opacity="0.4" />
      </g>
    </Frame>
  );
}
