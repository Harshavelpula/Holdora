import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { collections, getProduct, products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { Reveal, SectionHeading } from '../components/common';
import { ShareBar } from '../components/ShareBar';
import { contactLinks, site } from '../data/site';
import { Marquee, RotatingBadge } from '../components/Marquee';

export function Home() {
  return (
    <>
      <Hero />
      <Marquee
        items={['Wear Your Identity', '3D Printed', 'Original Concepts', 'Customisable', 'Designed Differently']}
      />
      <Collections />
      <Trending />
      <Marquee items={['Cartoon', 'Car', 'Elegant', 'Luxury', 'Creative', 'Customised']} inverted />
      <WhyHoldora />
      <TechTeaser />
      <BrandStatement />
      <SocialShowcase />
    </>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const yMock = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 grain opacity-60" aria-hidden="true" />
      <div className="orb absolute -left-32 top-16 h-[30rem] w-[30rem] opacity-40" aria-hidden="true" />
      <div className="orb absolute -right-24 bottom-10 h-96 w-96 opacity-30" aria-hidden="true" style={{ animationDelay: '-4s' }} />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none text-center font-display text-[18vw] font-black leading-none text-outline"
        aria-hidden="true"
      >
        HOLDORA
      </div>

      <div className="container-x relative grid items-center gap-12 pb-24 pt-14 lg:grid-cols-12 lg:pb-32 lg:pt-20">
        <motion.div style={{ y: yText }} className="lg:col-span-6">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="eyebrow mb-6"
          >
            3D-printed · Original concepts · {site.tagline}
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl font-bold leading-[1.02] text-navy sm:text-6xl lg:text-7xl"
          >
            Not Just an ID Holder.{' '}
            <span className="bg-gradient-to-r from-royal to-[#5B8CFF] bg-clip-text text-transparent">A Style Statement.</span>
          </motion.h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-navy/65"
          >
            Discover uniquely designed ID card holders created with creativity, precision and 3D printing technology.
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link to="/shop" className="btn-primary shine-btn px-7 py-3.5">
              Explore Collection
            </Link>
            <Link to="/technology" className="btn-ghost px-7 py-3.5">
              Discover Our Technology
            </Link>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: yMock }} className="relative lg:col-span-6">
          <HeroMockups />
        </motion.div>
      </div>
    </section>
  );
}

function HeroMockups() {
  const reduce = useReducedMotion();
  const items = [
    { id: 'hx-cartoon-bloom', cls: 'left-0 top-10 w-[58%]', rot: '-6deg', floatCls: 'float' },
    { id: 'hx-creative-prism', cls: 'right-0 top-0 w-[52%]', rot: '5deg', floatCls: 'float-delayed' },
    { id: 'hx-luxury-regal', cls: 'left-[18%] bottom-0 w-[60%]', rot: '-2deg', floatCls: 'float-delayed' },
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-xl">
      <div className="absolute inset-[10%] rounded-[3rem] bg-gradient-to-br from-white to-mist shadow-[inset_0_1px_0_#fff,0_40px_80px_-40px_rgba(10,26,79,0.35)]" aria-hidden="true" />
      {items.map((it, i) => {
        const p = getProduct(it.id);
        if (!p) return null;
        return (
          <motion.div
            key={it.id}
            className={`absolute ${it.cls}`}
            initial={reduce ? false : { opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Rotation and floating sit on an inner wrapper so they do not clash with framer-motion transforms. */}
            <div
              className={reduce ? '' : it.floatCls}
              style={reduce ? { transform: `rotate(${it.rot})` } : { ['--r' as string]: it.rot }}
            >
              <div className="overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-25px_rgba(10,26,79,0.45)] ring-1 ring-white/60">
                <ProductVisual product={p} className="aspect-[4/3] w-full" showLabel={i === 0} />
              </div>
            </div>
          </motion.div>
        );
      })}
      <div className="absolute -left-4 -top-4 z-10 hidden sm:block">
        <RotatingBadge text="WEAR YOUR IDENTITY • 3D PRINTED • " />
      </div>
      <div className="glass absolute bottom-2 left-2 rounded-2xl px-4 py-3 text-xs font-semibold text-navy shadow-lg">
        Concept representations · 3D-printed design
      </div>
    </div>
  );
}

/* ---------------- Collections ---------------- */
function Collections() {
  return (
    <section className="container-x py-24 lg:py-32">
      <SectionHeading
        eyebrow="Featured collections"
        title="Six worlds. One everyday essential."
        body="Each collection has its own visual identity, from playful characters to statement luxury."
      />
      <div className="mt-14 grid auto-rows-[22rem] gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((c, i) => (
          <Reveal
            key={c.slug}
            delay={(i % 3) * 0.08}
            className={`h-full ${i === 0 ? 'lg:col-span-2 lg:row-span-2' : ''} ${i === 3 ? 'lg:col-span-2' : ''}`}
          >
            <Link
              to={`/shop?collection=${c.slug}`}
              className="group relative block h-full overflow-hidden rounded-[2rem] shadow-[0_20px_50px_-30px_rgba(10,26,79,0.4)]"
              style={{ background: `linear-gradient(135deg, ${c.palette.from}, ${c.palette.to})` }}
            >
              <div className="relative h-full">
                <motion.div
                  className="h-full w-full"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProductVisual
                    product={{ name: c.name, collection: c.slug }}
                    className="h-full w-full"
                    showLabel={false}
                  />
                </motion.div>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div
                  className="rounded-2xl bg-white/90 p-5 backdrop-blur transition group-hover:bg-white"
                >
                  <h3 className="text-lg font-bold text-navy">{c.name}</h3>
                  <p className="mt-1 text-sm text-navy/60">{c.tagline}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-royal">
                    Explore
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Trending ---------------- */
function Trending() {
  const trending = products.filter((p) => p.trending).slice(0, 6);
  return (
    <section className="bg-mist py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Trending products" title="Most-noticed designs" body="A selection of demonstration products. Prices are sample values." />
          <Link to="/shop" className="btn-ghost shrink-0">
            Shop All
          </Link>
        </div>
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {trending.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
        <p className="mt-8 text-xs text-navy/50">
          Visuals are concept representations until original product photography is supplied.
        </p>
      </div>
    </section>
  );
}

/* ---------------- Why ---------------- */
function WhyHoldora() {
  const points = [
    { t: 'Original product concepts', d: 'Every holder starts as an original idea, not a copy of a generic template.' },
    { t: '3D printing technology', d: 'Digital models become physical pieces through additive manufacturing.' },
    { t: 'Creative designs', d: 'Playful, sporty, elegant and bold directions, each with a clear identity.' },
    { t: 'Customisation possibilities', d: 'Selected designs can be personalised. Availability is confirmed per enquiry.' },
    { t: 'Modern manufacturing approach', d: 'Design-led, digitally made, and refined step by step.' },
  ];
  return (
    <section className="container-x py-24 lg:py-32">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Why HOLDORA?" title="Designed Differently. Created for You." />
        </div>
        <ul className="grid gap-4 lg:col-span-7">
          {points.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.06}>
              <li className="group flex gap-5 rounded-3xl border border-navy/8 bg-white p-6 transition hover:border-royal/40 hover:shadow-[0_20px_40px_-25px_rgba(47,107,255,0.5)]">
                <span className="font-display text-sm font-bold text-royal">0{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold text-navy">{p.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-navy/60">{p.d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Tech teaser ---------------- */
function TechTeaser() {
  return (
    <section className="container-x">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-navy px-8 py-16 text-white sm:px-14 lg:py-20">
          <div className="absolute inset-0 grain opacity-[0.08]" aria-hidden="true" />
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-royal/40 blur-3xl" aria-hidden="true" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow mb-4 text-sky">Behind the product</p>
              <h2 className="text-3xl font-bold leading-tight sm:text-5xl">From Digital Design to Real-World Creation.</h2>
              <p className="mt-5 max-w-lg text-white/70">
                Five steps from concept sketch to a finished holder you can carry every day.
              </p>
              <Link to="/technology" className="btn-primary shine-btn mt-8">
                See the process
              </Link>
            </div>
            <ol className="grid gap-3">
              {['Concept Design', '3D Modelling', '3D Printing', 'Finishing and Assembly', 'Final Product'].map((s, i) => (
                <li key={s} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                  <span className="font-display text-sm font-bold text-sky">0{i + 1}</span>
                  <span className="font-medium">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- Brand statement ---------------- */
function BrandStatement() {
  return (
    <section className="container-x py-24 text-center lg:py-32">
      <Reveal>
        <p className="eyebrow mb-6 justify-center">Our belief</p>
        <blockquote className="mx-auto max-w-4xl font-display text-4xl font-bold leading-[1.1] text-navy sm:text-6xl">
          <WordReveal text="“Everyday essentials deserve" />{' '}
          <WordReveal text="extraordinary design.”" className="text-royal" />
        </blockquote>
        <p className="mx-auto mt-8 max-w-2xl text-navy/60">
          HOLDORA turns a small object you use every day into something you are happy to show.
        </p>
      </Reveal>
    </section>
  );
}

/* Words fade up one by one as they scroll into view. */
function WordReveal({ text, className = '' }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          className="inline-block"
          initial={reduce ? false : { opacity: 0.12, y: 18, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
        >
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </span>
  );
}

/* ---------------- Social ---------------- */
function SocialShowcase() {
  const tiles = [
    { t: 'Meet the Bloom Buddy', c: 'cartoon' as const, id: 'hx-cartoon-bloom' },
    { t: 'Built for the road', c: 'car' as const, id: 'hx-car-apex' },
    { t: 'Quiet refinement', c: 'elegant' as const, id: 'hx-elegant-arc' },
    { t: 'Make it yours', c: 'customised' as const, id: 'hx-custom-monogram' },
  ];
  const socials = [
    { label: 'Instagram', href: contactLinks.instagram },
    { label: 'WhatsApp', href: contactLinks.whatsapp },
  ].filter((s) => s.href);

  return (
    <section className="bg-mist py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Social" title="Made to be shared" body="Square-friendly visuals for Instagram, WhatsApp, Facebook and Pinterest campaigns." />
          <div className="flex flex-col gap-4 sm:items-end">
            {socials.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    Follow on {s.label}
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-sm text-navy/50">Social profile links will appear here once confirmed.</p>
            )}
            <ShareBar title="HOLDORA — Wear Your Identity." description="Uniquely designed ID card holders, 3D printed." />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {tiles.map((t, i) => {
            const p = getProduct(t.id);
            if (!p) return null;
            return (
              <Reveal key={t.id} delay={i * 0.07}>
                <Link to={`/product/${p.id}`} className="group relative block aspect-square overflow-hidden rounded-3xl">
                  <ProductVisual product={p} className="h-full w-full transition duration-700 group-hover:scale-105" showLabel={false} />
                  <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-navy/85 to-transparent p-4 pt-12 text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="text-sm font-semibold">{t.t}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6 text-xs text-navy/50">
          Concept visuals for campaign planning. Replace with approved brand photography when available.
        </p>
      </div>
    </section>
  );
}
