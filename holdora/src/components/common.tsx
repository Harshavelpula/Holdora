import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/** Scroll-triggered reveal wrapper. Respects reduced motion. */
export function Reveal({
  children,
  delay = 0,
  className = '',
  y = 24,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = 'left',
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: 'left' | 'center';
}) {
  return (
    <Reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl">{title}</h2>
      {body && <p className="mt-5 text-base leading-relaxed text-navy/65 sm:text-lg">{body}</p>}
    </Reveal>
  );
}

export function PageHero({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-navy/5 bg-mist">
      <div className="absolute inset-0 grain opacity-70" aria-hidden="true" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sky/30 blur-3xl" aria-hidden="true" />
      <div className="container-x relative py-20 sm:py-24">
        <Reveal>
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] text-navy sm:text-6xl">{title}</h1>
          {body && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy/65">{body}</p>}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
