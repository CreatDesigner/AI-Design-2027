import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useRef, useState } from 'react';

interface NumberBeat {
  id: string;
  eyebrow: string;
  fromValue: number;
  toValue: number;
  prefix: string;
  suffix: string;
  title: string;
  subtitle: string;
}

const BEATS: NumberBeat[] = [
  {
    id: 'team',
    eyebrow: '01 · Размер команды',
    fromValue: 15,
    toValue: 4,
    prefix: '',
    suffix: ' чел.',
    title: 'Команда сжимается с 15 до 4 человек',
    subtitle: 'Меньше согласований и встреч — каждый специалист опирается на агентов.',
  },
  {
    id: 'speed',
    eyebrow: '02 · Скорость работы',
    fromValue: 1,
    toValue: 2,
    prefix: '×',
    suffix: '',
    title: 'Полный цикл задачи ускоряется вдвое',
    subtitle: 'От постановки задачи до живого прототипа и готовых экранов за 24 часа.',
  },
  {
    id: 'detail',
    eyebrow: '03 · Детализация макетов',
    fromValue: 1,
    toValue: 4,
    prefix: '×',
    suffix: '',
    title: 'Детализация и глубина проработки растут в 4 раза',
    subtitle: 'Появилось время собирать чистые компоненты для переиспользования в других продуктах.',
  },
  {
    id: 'agents',
    eyebrow: '04 · Команда агентов',
    fromValue: 0,
    toValue: 8,
    prefix: '',
    suffix: ' агентов',
    title: 'Восемь специализированных ролей в связке',
    subtitle: 'Прототип, наброски, компоненты, состояния, ревью, тексты, анимации и аудит.',
  },
];

export function ScrollNumbersSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [displayNumber, setDisplayNumber] = useState<number>(BEATS[0].fromValue);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 145,
    damping: 25,
    mass: 0.4,
  });

  // Camera zoom-in portal: expands from deep space as the section enters the viewport
  const portalClip = useTransform(
    smooth,
    [0, 0.22],
    ['inset(14% 20% 14% 20% round 40px)', 'inset(0% 0% 0% 0% round 0px)']
  );
  const portalRimOpacity = useTransform(smooth, [0, 0.14, 0.24], [0.9, 0.65, 0]);
  const cameraScale = useTransform(smooth, [0, 0.24], [0.28, 1]);
  const cameraOpacity = useTransform(smooth, [0.02, 0.2], [0, 1]);
  const cameraBlur = useTransform(smooth, [0.02, 0.2], ['blur(14px)', 'blur(0px)']);

  useMotionValueEvent(smooth, 'change', (latest) => {
    const beatsStart = 0.22;
    const normalized = Math.max(0, Math.min(0.9999, (latest - beatsStart) / (1 - beatsStart)));
    const total = BEATS.length;
    const rawIdx = Math.floor(normalized * total);
    const localProgress = normalized * total - rawIdx;

    const settleProgress = Math.min(1, localProgress / 0.65);
    const eased = 1 - Math.pow(1 - settleProgress, 3);

    const beat = BEATS[rawIdx];
    const interpolated = Math.round(
      beat.fromValue + (beat.toValue - beat.fromValue) * eased
    );

    setActiveIdx(rawIdx);
    setDisplayNumber(interpolated);
  });

  const jumpToBeat = (idx: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const totalRunway = containerRef.current.offsetHeight;
    const beatsStart = 0.22;
    const targetProgress = beatsStart + ((idx + 0.55) / BEATS.length) * (1 - beatsStart);
    const targetY = sectionTop - window.innerHeight + totalRunway * targetProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const currentBeat = BEATS[activeIdx] ?? BEATS[0];

  if (reduce) {
    return (
      <section id="numbers" className="bg-[#030406] text-zinc-100 py-20 border-t border-white/10">
        <div className="mx-auto max-w-[1160px] px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BEATS.map((b) => (
            <div key={b.id} className="rounded-2xl border border-white/10 bg-[#080B0E] p-6">
              <div className="text-xs text-emerald-400 mb-2">{b.eyebrow}</div>
              <div className="font-mono text-4xl font-bold text-white tabular-nums">
                {b.prefix}
                {b.toValue}
                {b.suffix}
              </div>
              <h3 className="mt-3 text-base font-semibold text-zinc-100">{b.title}</h3>
              <p className="mt-1.5 text-xs text-zinc-400">{b.subtitle}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id="numbers"
      className="relative bg-[#030406] h-[330vh]"
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full overflow-hidden">
        <motion.div
          style={{ clipPath: portalClip }}
          className="relative flex h-full w-full flex-col items-center justify-center bg-[#05080B] void-grid text-zinc-100 px-6 will-change-transform"
        >
          {/* Ambient phosphor-emerald backlight behind the zooming numeral */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.14)_0%,rgba(16,185,129,0.03)_42%,transparent_72%)]"
          />

          {/* Glowing portal frame edge visible during the zoom-in entrance */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: portalRimOpacity }}
            className="pointer-events-none absolute inset-0 border border-emerald-500/40 shadow-[inset_0_0_80px_rgba(16,185,129,0.18)]"
          />

          {/* Subtle arcane circular reticle around the center */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25"
          >
            <div className="h-[420px] w-[420px] max-w-[84vw] rounded-full border border-emerald-500/20" />
            <div className="absolute h-[290px] w-[290px] max-w-[64vw] rounded-full border border-white/10 border-dashed" />
          </div>

          <motion.div
            style={{
              scale: cameraScale,
              opacity: cameraOpacity,
              filter: cameraBlur,
            }}
            className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center will-change-transform"
          >
            {/* Minimalist chapter progress indicators */}
            <div className="mb-10 flex items-center gap-2">
              {BEATS.map((beat, idx) => (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => jumpToBeat(idx)}
                  aria-label={beat.title}
                  className="group py-2 px-1 focus-visible:outline-none"
                >
                  <span
                    className={`block h-1 rounded-full transition-all duration-300 ${
                      idx === activeIdx
                        ? 'w-10 bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.75)]'
                        : idx < activeIdx
                          ? 'w-5 bg-emerald-500/40'
                          : 'w-5 bg-white/15 group-hover:bg-white/30'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Z-axis Camera Zoom transition between the 4 beats */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBeat.id}
                initial={{ opacity: 0, scale: 0.5, filter: 'blur(12px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.55, filter: 'blur(10px)' }}
                transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                <p className="text-xs font-medium tracking-wide text-emerald-400 mb-4">
                  {currentBeat.eyebrow}
                </p>

                <div
                  className="font-mono text-[clamp(4.5rem,12vw,9rem)] font-bold leading-none tracking-tight text-white tabular-nums select-none drop-shadow-[0_0_32px_rgba(16,185,129,0.22)]"
                  aria-live="polite"
                >
                  {currentBeat.prefix}
                  {displayNumber}
                  <span className="text-[0.4em] font-semibold text-zinc-400 ml-1">
                    {currentBeat.suffix}
                  </span>
                </div>

                <div className="mt-8">
                  <h2 className="text-2xl lg:text-4xl font-bold tracking-tight text-zinc-50 mb-3">
                    {currentBeat.title}
                  </h2>
                  <p className="mx-auto max-w-lg text-sm lg:text-base leading-relaxed text-zinc-400">
                    {currentBeat.subtitle}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-12 text-xs text-zinc-500">
              Листайте вниз — камера приближает цифры
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
