import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Official HOLDORA logo.
 * Place the supplied original artwork at public/brand/holdora-logo.png
 * (transparent background preferred). The artwork is never redrawn or altered here.
 * Until the file exists, a plain typeset wordmark is shown as a temporary stand-in.
 */
export const LOGO_SRC = '/brand/holdora-logo.png';

function LogoImageOrWordmark({ className = '' }: { className?: string }) {
  const [missing, setMissing] = useState(false);
  if (missing) {
    return (
      <span className={`font-display font-bold tracking-[0.18em] text-navy ${className}`} aria-label="HOLDORA">
        HOLDORA
      </span>
    );
  }
  return (
    <img
      src={LOGO_SRC}
      alt="HOLDORA"
      className={className}
      draggable={false}
      onError={() => setMissing(true)}
    />
  );
}

/** Static logo for footers and other places. */
export function Logo({ className = 'h-9 w-auto' }: { className?: string }) {
  return <LogoImageOrWordmark className={className} />;
}

/** Header logo: a single, short entrance so the header feels alive without distraction. */
export function AnimatedHeaderLogo({ className = 'h-10 w-auto' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="relative inline-flex overflow-hidden"
      initial={reduce ? false : { opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { scale: 1.03 }}
    >
      <LogoImageOrWordmark className={className} />
      {!reduce && (
        <span className="light-sweep pointer-events-none absolute inset-0" aria-hidden="true" />
      )}
    </motion.span>
  );
}
