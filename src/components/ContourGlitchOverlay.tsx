import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect } from 'react';

interface ContourGlitchOverlayProps {
  open: boolean;
  triggerKey: number;
  onComplete: () => void;
}

const GLITCH_BANDS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  top: i * 7.14,
  height: 3 + (i % 4) * 3,
  offset: (i % 2 === 0 ? 1 : -1) * (22 + (i % 5) * 18),
  delay: (i % 5) * 0.035,
}));

export function ContourGlitchOverlay({
  open,
  triggerKey,
  onComplete,
}: ContourGlitchOverlayProps) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const target = document.getElementById('numbers');

    if (reduce) {
      target?.scrollIntoView({ behavior: 'smooth' });
      const t = window.setTimeout(onComplete, 180);
      return () => window.clearTimeout(t);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Jump straight into the numbers contour under cover of the glitch flash
    const tJump = window.setTimeout(() => {
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY + window.innerHeight * 0.12;
        window.scrollTo({ top, behavior: 'auto' });
      }
    }, 440);

    const tDone = window.setTimeout(() => {
      onComplete();
    }, 820);

    return () => {
      window.clearTimeout(tJump);
      window.clearTimeout(tDone);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, triggerKey, reduce, onComplete]);

  return (
    <AnimatePresence>
      {open && !reduce && (
        <motion.div
          key={triggerKey}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.82, times: [0, 0.12, 0.72, 1] }}
          className="pointer-events-auto fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#030406]/90 backdrop-blur-[2px] select-none"
        >
          {/* Chromatic tear slices matching rocket launch glitch */}
          {GLITCH_BANDS.map((band) => (
            <motion.div
              key={band.id}
              initial={{ x: 0, opacity: 0 }}
              animate={{
                x: [0, band.offset, -band.offset * 0.75, band.offset * 1.15, 0],
                opacity: [0.9, 1, 0.45, 0.95, 0],
              }}
              transition={{ duration: 0.42, delay: band.delay, repeat: 1 }}
              style={{ top: `${band.top}%`, height: `${band.height}%` }}
              className="pointer-events-none absolute inset-x-0 border-y border-emerald-400/55 bg-emerald-500/15 mix-blend-screen"
            />
          ))}

          {/* Warped HUD signal burst */}
          <motion.div
            animate={{
              skewX: [0, -14, 18, -8, 0],
              scaleY: [1, 1.05, 0.9, 0.12, 0],
              opacity: [1, 0.9, 1, 0.85, 0],
            }}
            transition={{ duration: 0.78, times: [0, 0.22, 0.48, 0.8, 1] }}
            className="relative max-w-xl px-6 text-center"
          >
            <div className="font-mono text-2xl sm:text-4xl font-bold tracking-tight text-white">
              ЦИФРОВОЙ КОНТУР · 2027
            </div>
            <div className="mt-3 font-mono text-xs tracking-widest text-emerald-400 uppercase">
              ВХОД В СИСТЕМУ ДАННЫХ...
            </div>
          </motion.div>

          {/* Peak transition flash */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 0.75, 0] }}
            transition={{ duration: 0.82, times: [0, 0.44, 0.56, 0.78] }}
            className="pointer-events-none absolute inset-0 bg-emerald-300"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
