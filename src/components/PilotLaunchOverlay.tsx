import { RotateCcw } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';

type LaunchPhase = 'countdown' | 'liftoff' | 'glitch' | 'rebooted';

interface PilotLaunchOverlayProps {
  open: boolean;
  launchKey: number;
  onClose: () => void;
  onReplay: () => void;
}

const SPARKS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: 42 + ((i * 17) % 16) - 8,
  delay: (i % 7) * 0.08,
  duration: 0.45 + (i % 5) * 0.12,
  driftX: ((i % 9) - 4) * 14,
  size: 2 + (i % 3) * 1.5,
}));

const SPEED_STREAKS = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: ((i * 23 + 7) % 94) + 3,
  delay: (i % 6) * 0.11,
  duration: 0.32 + (i % 4) * 0.09,
  height: 60 + (i % 5) * 35,
  opacity: 0.15 + (i % 4) * 0.12,
}));

const GLITCH_SLICES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  top: i * 8.33,
  height: 4 + (i % 4) * 3,
  offset: (i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 16),
  delay: (i % 4) * 0.05,
}));

export function PilotLaunchOverlay({
  open,
  launchKey,
  onClose,
  onReplay,
}: PilotLaunchOverlayProps) {
  const [phase, setPhase] = useState<LaunchPhase>('countdown');
  const [countdown, setCountdown] = useState<number>(3);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (reduce) {
      setPhase('glitch');
      const t = window.setTimeout(() => {
        window.scrollTo({ top: 0 });
        setPhase('rebooted');
      }, 450);
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = prevOverflow;
      };
    }

    setPhase('countdown');
    setCountdown(3);

    const t1 = window.setTimeout(() => setCountdown(2), 420);
    const t2 = window.setTimeout(() => setCountdown(1), 840);
    const t3 = window.setTimeout(() => {
      setCountdown(0);
      setPhase('liftoff');
    }, 1260);
    const t4 = window.setTimeout(() => {
      setPhase('glitch');
    }, 2850);
    const t5 = window.setTimeout(() => {
      // Simulated site reboot back to top with post-launch confirmation
      window.scrollTo({ top: 0 });
      setPhase('rebooted');
    }, 3850);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, launchKey, reduce]);

  const phaseLabel = useMemo(() => {
    if (phase === 'countdown') return `ЗАЖИГАНИЕ · T-${countdown}`;
    if (phase === 'liftoff') return 'ВЫХОД НА ОРБИТУ · ТЯГА 100%';
    if (phase === 'glitch') return 'СБОЙ КОНТУРА · ПЕРЕЗАГРУЗКА';
    return 'КОНТУР 2027 · АКТИВЕН';
  }, [countdown, phase]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Запуск пилота"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] overflow-hidden bg-[#030406] text-zinc-100 select-none"
        >
          {/* Moving cosmic void grid */}
          <motion.div
            aria-hidden="true"
            animate={
              phase === 'liftoff'
                ? { y: ['0px', '480px'] }
                : phase === 'countdown'
                  ? { y: ['0px', '48px'] }
                  : { y: '0px' }
            }
            transition={{
              duration: phase === 'liftoff' ? 0.55 : 1.2,
              repeat: phase === 'countdown' || phase === 'liftoff' ? Infinity : 0,
              ease: 'linear',
            }}
            className="pointer-events-none absolute -inset-y-96 inset-x-0 void-grid opacity-70"
          />

          {/* Camera vibration wrapper during ignition & liftoff */}
          <motion.div
            animate={
              phase === 'countdown'
                ? { x: [0, -2, 2, -1.5, 1.5, 0], y: [0, 1.5, -1.5, 1, -1, 0] }
                : phase === 'liftoff'
                  ? { x: [0, -5, 5, -4, 4, -2, 2, 0], y: [0, 4, -4, 3, -3, 2, 0] }
                  : { x: 0, y: 0 }
            }
            transition={{
              duration: phase === 'liftoff' ? 0.22 : 0.35,
              repeat: phase === 'countdown' || phase === 'liftoff' ? Infinity : 0,
            }}
            className="relative flex h-full w-full flex-col items-center justify-center px-6"
          >
            {/* Ambient radial thruster glow */}
            <motion.div
              aria-hidden="true"
              animate={
                phase === 'liftoff'
                  ? { opacity: [0.65, 1, 0.8], scale: [1, 1.35, 1.1] }
                  : phase === 'countdown'
                    ? { opacity: [0.35, 0.65, 0.35], scale: [0.95, 1.08, 0.95] }
                    : { opacity: 0.25, scale: 1 }
              }
              transition={{ duration: 0.6, repeat: Infinity }}
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.28)_0%,rgba(16,185,129,0.06)_38%,transparent_70%)]"
            />

            {/* High-velocity vertical streaks during liftoff */}
            {phase === 'liftoff' && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                {SPEED_STREAKS.map((streak) => (
                  <motion.div
                    key={streak.id}
                    initial={{ y: '-25vh', opacity: 0 }}
                    animate={{ y: '125vh', opacity: [0, streak.opacity, 0] }}
                    transition={{
                      duration: streak.duration,
                      delay: streak.delay,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    style={{
                      left: `${streak.left}%`,
                      height: `${streak.height}px`,
                    }}
                    className="absolute w-px bg-gradient-to-b from-transparent via-emerald-400 to-white"
                  />
                ))}
              </div>
            )}

            {/* Top minimalist HUD status */}
            {phase !== 'rebooted' && (
              <div className="absolute top-8 inset-x-0 flex justify-center px-6">
                <div className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
                  {phaseLabel}
                </div>
              </div>
            )}

            {/* STAGE 1 & 2: ROCKET + IGNITION + LIFTOFF */}
            {(phase === 'countdown' || phase === 'liftoff') && (
              <div className="relative flex flex-col items-center justify-center">
                {/* Shockwave ring on liftoff */}
                {phase === 'liftoff' && (
                  <motion.div
                    initial={{ scale: 0.25, opacity: 0.9 }}
                    animate={{ scale: 3.4, opacity: 0 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute h-44 w-44 rounded-full border-2 border-emerald-400 shadow-[0_0_40px_rgba(16,185,129,0.8)]"
                  />
                )}

                {/* Concentric target lock */}
                <motion.div
                  animate={
                    phase === 'liftoff'
                      ? { scale: 1.8, opacity: 0 }
                      : { rotate: 360, scale: [1, 1.04, 1] }
                  }
                  transition={
                    phase === 'liftoff'
                      ? { duration: 0.5 }
                      : { rotate: { duration: 6, repeat: Infinity, ease: 'linear' }, scale: { duration: 0.8, repeat: Infinity } }
                  }
                  className="pointer-events-none absolute h-64 w-64 rounded-full border border-emerald-500/25 border-dashed"
                />

                {/* Rocket Vehicle SVG */}
                <motion.div
                  initial={{ y: 24, scale: 0.92 }}
                  animate={
                    phase === 'countdown'
                      ? { y: [0, -2, 1, 0], scale: 1 }
                      : {
                          y: [0, 12, -920],
                          scale: [1, 1.06, 0.72],
                        }
                  }
                  transition={
                    phase === 'countdown'
                      ? { duration: 0.24, repeat: Infinity }
                      : { duration: 1.48, times: [0, 0.14, 1], ease: [0.55, 0.03, 0.85, 0.2] }
                  }
                  className="relative z-10 flex flex-col items-center"
                >
                  <svg
                    width="96"
                    height="156"
                    viewBox="0 0 96 156"
                    fill="none"
                    aria-hidden="true"
                    className="drop-shadow-[0_0_28px_rgba(16,185,129,0.55)]"
                  >
                    {/* Left & Right Stealth Fins */}
                    <path d="M28 84L10 116L29 108Z" fill="#0B1612" stroke="#10B981" strokeWidth="1.5" />
                    <path d="M68 84L86 116L67 108Z" fill="#0B1612" stroke="#10B981" strokeWidth="1.5" />
                    {/* Fuselage */}
                    <path
                      d="M48 8C62 28 68 58 68 106H28C28 58 34 28 48 8Z"
                      fill="#0D1418"
                      stroke="#E4E4E7"
                      strokeWidth="1.75"
                    />
                    {/* Nose glow strip */}
                    <path d="M48 14L48 44" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
                    {/* Porthole */}
                    <circle cx="48" cy="58" r="9" fill="#030406" stroke="#34D399" strokeWidth="2" />
                    <circle cx="48" cy="58" r="3.5" fill="#10B981" />
                    {/* Nozzle */}
                    <path d="M35 106H61L65 118H31L35 106Z" fill="#18181B" stroke="#71717A" strokeWidth="1.5" />
                  </svg>

                  {/* Thruster Plasma Plume */}
                  <motion.div
                    animate={
                      phase === 'liftoff'
                        ? {
                            scaleY: [1.6, 2.8, 2.1, 3.2],
                            scaleX: [1.1, 1.35, 1.05],
                            opacity: [0.95, 1, 0.9],
                          }
                        : {
                            scaleY: [0.55, 0.95, 0.65],
                            scaleX: [0.85, 1.05, 0.9],
                            opacity: [0.7, 0.95, 0.75],
                          }
                    }
                    transition={{ duration: 0.14, repeat: Infinity }}
                    className="-mt-9 origin-top flex flex-col items-center"
                  >
                    <div className="h-24 w-10 rounded-full bg-gradient-to-b from-white via-emerald-400 to-transparent blur-[2px]" />
                    <div className="-mt-20 h-36 w-16 rounded-full bg-gradient-to-b from-emerald-400/70 via-emerald-500/30 to-transparent blur-md" />
                  </motion.div>
                </motion.div>

                {/* Exhaust Sparks */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-64">
                  {SPARKS.map((sp) => (
                    <motion.span
                      key={sp.id}
                      initial={{ y: 20, x: 0, opacity: 0.9, scale: 1 }}
                      animate={{
                        y: phase === 'liftoff' ? 280 : 120,
                        x: sp.driftX,
                        opacity: 0,
                        scale: 0.2,
                      }}
                      transition={{
                        duration: phase === 'liftoff' ? sp.duration * 0.65 : sp.duration,
                        delay: sp.delay,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                      style={{
                        left: `${sp.left}%`,
                        width: `${sp.size}px`,
                        height: `${sp.size}px`,
                      }}
                      className="absolute rounded-full bg-emerald-300 shadow-[0_0_8px_#34D399]"
                    />
                  ))}
                </div>

                {/* Big T-minus Numeral during Countdown */}
                {phase === 'countdown' && (
                  <motion.div
                    key={countdown}
                    initial={{ scale: 1.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.22 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="pointer-events-none absolute font-mono text-[11rem] font-bold text-emerald-400 tabular-nums"
                  >
                    {countdown}
                  </motion.div>
                )}
              </div>
            )}

            {/* STAGE 3: GLITCH TEAR + SIGNAL COLLAPSE */}
            {phase === 'glitch' && (
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
                {/* RGB / Emerald-Crimson chromatic tear bands */}
                {GLITCH_SLICES.map((sl) => (
                  <motion.div
                    key={sl.id}
                    initial={{ x: 0, opacity: 0 }}
                    animate={{
                      x: [0, sl.offset, -sl.offset * 0.7, sl.offset * 1.2, 0],
                      opacity: [0.9, 1, 0.4, 0.95, 0],
                    }}
                    transition={{ duration: 0.45, delay: sl.delay, repeat: 1 }}
                    style={{ top: `${sl.top}%`, height: `${sl.height}%` }}
                    className="pointer-events-none absolute inset-x-0 border-y border-emerald-400/50 bg-emerald-500/15 mix-blend-screen"
                  />
                ))}

                {/* Glitching distorted ghost UI frame */}
                <motion.div
                  animate={{
                    skewX: [0, -14, 18, -8, 0],
                    scaleY: [1, 1.04, 0.92, 0.08, 0],
                    opacity: [1, 0.85, 1, 0.9, 0],
                  }}
                  transition={{ duration: 0.92, times: [0, 0.25, 0.5, 0.82, 1] }}
                  className="relative max-w-xl text-center px-6"
                >
                  <div className="font-mono text-2xl sm:text-4xl font-bold tracking-tight text-white">
                    СИНХРОНИЗАЦИЯ · 2027
                  </div>
                  <div className="mt-3 font-mono text-xs text-emerald-400">
                    ПЕРЕЗАГРУЗКА КОНТУРА АГЕНТОВ...
                  </div>
                </motion.div>

                {/* White CRT collapse flash right before reboot screen */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0, 0.9, 0] }}
                  transition={{ duration: 0.95, times: [0, 0.72, 0.86, 1] }}
                  className="pointer-events-none absolute inset-0 bg-emerald-300"
                />
              </div>
            )}

            {/* STAGE 4: REBOOTED CONFIRMATION */}
            {phase === 'rebooted' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 mx-auto max-w-2xl text-center"
              >
                <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/50 bg-emerald-950/50 shadow-[0_0_40px_rgba(16,185,129,0.35)]">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 2C15 6 16.5 10.5 16.5 17H7.5C7.5 10.5 9 6 12 2Z"
                      stroke="#34D399"
                      strokeWidth="1.75"
                    />
                    <path d="M7.5 13L4 17.5L7.5 16.5Z" fill="#10B981" />
                    <path d="M16.5 13L20 17.5L16.5 16.5Z" fill="#10B981" />
                    <circle cx="12" cy="10" r="2" fill="#34D399" />
                  </svg>
                </div>

                <p className="font-mono text-xs tracking-widest text-emerald-400 uppercase mb-4">
                  Перезагрузка завершена
                </p>

                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-5">
                  Пилот запущен, 2027 год будет еще интереснее
                </h2>

                <p className="text-sm sm:text-base text-zinc-400 mb-10">
                  Восемь агентов переведены в рабочий контур · Скорость ×2 · Детализация ×4
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    Вернуться на сайт
                  </button>
                  <button
                    type="button"
                    onClick={onReplay}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-zinc-200 hover:border-white/30 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Повторить запуск</span>
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
