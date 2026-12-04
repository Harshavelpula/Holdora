import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Logo } from './Logo';
import { site } from '../data/site';

/**
 * Signature opening. Plays once per browser session (see App.tsx).
 * Sequence: white → logo outline → wings open → lettering reveal →
 * royal-blue light sweep → tagline → elegant handover to the homepage.
 */
const TIMINGS = {
  outline: 250,
  wings: 900,
  letters: 1700,
  sweep: 2350,
  tagline: 2850,
  exit: 3700,
} as const;

type Phase = keyof typeof TIMINGS | 'done';

export function Intro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('outline');
  const [closing, setClosing] = useState(false);

  // Reduced motion: a brief, calm fade instead of the full sequence.
  const timings = reduce
    ? { outline: 0, wings: 0, letters: 150, sweep: 150, tagline: 300, exit: 700 }
    : TIMINGS;

  const finish = () => {
    setClosing(true);
    setTimeout(onDone, reduce ? 150 : 550);
  };

  useEffect(() => {
    const timers = (Object.keys(timings) as (keyof typeof TIMINGS)[]).map((key) =>
      window.setTimeout(() => {
        if (key === 'exit') finish();
        else setPhase(key);
      }, timings[key]),
    );
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  // Keyboard skip (Esc / Enter / Space)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['Escape', 'Enter', ' '].includes(e.key)) finish();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const order = ['outline', 'wings', 'letters', 'sweep', 'tagline', 'exit', 'done'] as const;
  const reached = (p: Phase) => order.indexOf(phase) >= order.indexOf(p);

  return (
    <AnimatePresence>
      {!closing && (
        <motion.div
          key="intro"
          role="dialog"
          aria-label="HOLDORA introduction"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduce ? 0.15 : 0.55, ease: 'easeInOut' } }}
        >
          <div className="relative flex flex-col items-center gap-6">
            {/* Outline / wing unfold / lettering reveal are applied to the original artwork as one unit. */}
            <motion.div
              initial={{ clipPath: 'inset(0 50% 0 50%)', opacity: 0, filter: 'blur(10px)' }}
              animate={
                reached('outline')
                  ? {
                      clipPath: 'inset(0 0% 0 0%)',
                      opacity: 1,
                      filter: 'blur(0px)',
                    }
                  : {}
              }
              transition={{ duration: reduce ? 0.2 : 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <motion.div
                animate={reached('wings') ? { scaleX: 1, opacity: 1 } : { scaleX: 0.86, opacity: 0.4 }}
                transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'center' }}
              >
                <motion.div
                  animate={reached('letters') ? { clipPath: 'inset(0 0% 0 0%)' } : { clipPath: 'inset(0 0% 0 100%)' }}
                  transition={{ duration: reduce ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Logo className="h-20 w-auto sm:h-28" />
                </motion.div>
              </motion.div>
              {reached('sweep') && !reduce && (
                <motion.span
                  aria-hidden="true"
                  className="light-sweep pointer-events-none absolute inset-0 overflow-hidden"
                />
              )}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 8, letterSpacing: '0.1em' }}
              animate={
                reached('tagline')
                  ? { opacity: 1, y: 0, letterSpacing: '0.32em' }
                  : { opacity: 0, y: 8, letterSpacing: '0.1em' }
              }
              transition={{ duration: reduce ? 0.2 : 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-sm font-medium uppercase text-royal sm:text-base"
            >
              {site.tagline}
            </motion.p>
          </div>

          <button
            type="button"
            onClick={finish}
            className="absolute bottom-8 right-6 rounded-full border border-navy/15 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-navy/70 transition hover:border-royal hover:text-royal"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
