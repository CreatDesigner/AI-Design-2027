import { MoveHorizontal } from 'lucide-react';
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
import { TIMELINE_STEPS } from '../data/presentationData';
import { ScrollReveal } from './MotionPrimitives';

const CARD_WIDTH = 420;
const CARD_GAP = 32;
const STEP_STRIDE = CARD_WIDTH + CARD_GAP;

export function ProcessAndCode() {
  const [splitPct, setSplitPct] = useState<number>(64);
  const [isDraggingSplit, setIsDraggingSplit] = useState<boolean>(false);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const splitBoxRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const updateSplitFromClientX = (clientX: number) => {
    const el = splitBoxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(4, Math.min(96, Math.round(pct))));
  };

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  // Cinema camera zoom-in portal identical to ScrollNumbersSection
  const portalClip = useTransform(
    smooth,
    [0, 0.22],
    ['inset(14% 20% 14% 20% round 40px)', 'inset(0% 0% 0% 0% round 0px)']
  );
  const portalRimOpacity = useTransform(smooth, [0, 0.14, 0.24], [0.9, 0.65, 0]);
  const cameraScale = useTransform(smooth, [0, 0.24], [0.32, 1]);
  const cameraOpacity = useTransform(smooth, [0.02, 0.2], [0, 1]);
  const cameraBlur = useTransform(smooth, [0.02, 0.2], ['blur(14px)', 'blur(0px)']);

  // Horizontal card spotlight glides after portal opens (0.22 -> 1.0)
  const x = useTransform(
    smooth,
    [0.22, 1],
    [0, -(TIMELINE_STEPS.length - 1) * STEP_STRIDE]
  );

  useMotionValueEvent(smooth, 'change', (latest) => {
    const normalized = Math.max(0, Math.min(1, (latest - 0.22) / 0.78));
    const nearest = Math.round(normalized * (TIMELINE_STEPS.length - 1));
    setActiveIdx(nearest);
  });

  const jumpToStep = (idx: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const totalRunway = trackRef.current.offsetHeight;
    const targetProgress = 0.22 + (idx / (TIMELINE_STEPS.length - 1)) * 0.78;
    const targetY = sectionTop - window.innerHeight + totalRunway * targetProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const activeStep = TIMELINE_STEPS[activeIdx] ?? TIMELINE_STEPS[0];

  return (
    <>
      {/* Sticky Horizontal Spotlight Deck with Cinema Camera Zoom Portal */}
      <section id="process" className="bg-[#030406] text-zinc-100 border-t border-white/10">
        {!reduce ? (
          <div ref={trackRef} className="hidden lg:block relative h-[340vh]">
            <div className="sticky top-16 h-[calc(100vh-4rem)] w-full overflow-hidden">
              <motion.div
                style={{ clipPath: portalClip }}
                className="relative flex h-full w-full flex-col justify-center bg-[#05080B] void-grid will-change-transform"
              >
                {/* Ambient phosphor-emerald halo behind the focused spotlight card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.12)_0%,transparent_65%)]"
                />

                {/* Glowing portal edge during zoom-in entrance */}
                <motion.div
                  aria-hidden="true"
                  style={{ opacity: portalRimOpacity }}
                  className="pointer-events-none absolute inset-0 border border-emerald-500/40 shadow-[inset_0_0_80px_rgba(16,185,129,0.18)]"
                />

                <motion.div
                  style={{
                    scale: cameraScale,
                    opacity: cameraOpacity,
                    filter: cameraBlur,
                  }}
                  className="relative z-10 w-full will-change-transform"
                >
                  {/* Centered Header + Interactive Step Selector */}
                  <div className="mx-auto w-full max-w-[1160px] px-6 mb-10 flex items-end justify-between gap-8">
                    <div>
                      <p className="text-xs font-medium tracking-wide text-emerald-400 mb-3">
                        24 часа от задачи до показа
                      </p>
                      <h2 className="text-4xl font-bold tracking-tight text-zinc-50">
                        Пять шагов рабочего цикла
                      </h2>
                    </div>

                    <div className="flex items-center gap-2">
                      {TIMELINE_STEPS.map((st, idx) => {
                        const isCurrent = idx === activeIdx;
                        return (
                          <button
                            key={st.step}
                            type="button"
                            onClick={() => jumpToStep(idx)}
                            className={`relative rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                              isCurrent
                                ? 'text-white font-semibold'
                                : 'text-zinc-500 hover:text-zinc-300'
                            }`}
                          >
                            {isCurrent && (
                              <motion.span
                                layoutId="process-step-indicator"
                                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                                className="absolute inset-0 rounded-lg border border-emerald-500/60 bg-emerald-950/50"
                              />
                            )}
                            <span className="relative z-10 tabular-nums">{st.step}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Centered Spotlight Track with edge vignette */}
                  <div className="relative w-full py-6">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 z-20 w-32 bg-gradient-to-r from-[#05080B] to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 z-20 w-32 bg-gradient-to-l from-[#05080B] to-transparent"
                    />

                    <div style={{ paddingLeft: `calc(50% - ${CARD_WIDTH / 2}px)` }}>
                      <motion.div
                        style={{ x, gap: `${CARD_GAP}px` }}
                        className="flex items-stretch will-change-transform"
                      >
                        {TIMELINE_STEPS.map((item, idx) => {
                          const isActive = idx === activeIdx;
                          return (
                            <motion.button
                              key={item.step}
                              type="button"
                              onClick={() => jumpToStep(idx)}
                              animate={{
                                opacity: isActive ? 1 : 0.25,
                                scale: isActive ? 1.03 : 0.92,
                                y: isActive ? -6 : 6,
                              }}
                              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                              style={{ width: `${CARD_WIDTH}px` }}
                              className={`relative shrink-0 text-left rounded-2xl border p-8 flex flex-col justify-between min-h-[285px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                                isActive
                                  ? 'border-emerald-500/70 bg-[#0B1410] shadow-[0_24px_70px_-20px_rgba(16,185,129,0.35)]'
                                  : 'border-white/10 bg-[#090B0E]'
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between text-xs font-mono mb-5 tabular-nums">
                                  <span className={isActive ? 'text-emerald-400' : 'text-zinc-500'}>
                                    {item.step} · {item.day}
                                  </span>
                                  <span className={isActive ? 'text-emerald-400' : 'text-zinc-500'}>
                                    {item.duration}
                                  </span>
                                </div>

                                <h3 className="text-xl font-bold text-zinc-50 mb-3 leading-snug">
                                  {item.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-zinc-300">
                                  {item.summary}
                                </p>
                              </div>

                              <div className="pt-5 mt-6 border-t border-white/10 flex items-center justify-between text-xs">
                                <span className="text-zinc-400">{item.actor}</span>
                                {isActive && (
                                  <span className="font-mono text-emerald-400">В фокусе</span>
                                )}
                              </div>
                            </motion.button>
                          );
                        })}
                      </motion.div>
                    </div>
                  </div>

                  {/* Active Step Outcome Spotlight Bar */}
                  <div className="mx-auto w-full max-w-[1160px] px-6 mt-6">
                    <div className="mx-auto max-w-[680px] rounded-xl border border-white/10 bg-[#080B0E]/95 px-6 py-4">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeStep.step}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                        >
                          <div>
                            <span className="text-zinc-500">На выходе: </span>
                            <span className="font-medium text-zinc-100">{activeStep.artifact}</span>
                          </div>
                          <span className="font-mono text-emerald-400 shrink-0 tabular-nums">
                            Шаг {activeIdx + 1} из {TIMELINE_STEPS.length}
                          </span>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        ) : null}

        {/* Mobile / Reduced Motion vertical fallback */}
        <div className={`${reduce ? 'block' : 'lg:hidden'} bg-[#030406] py-20 px-6`}>
          <div className="max-w-[1160px] mx-auto">
            <p className="text-xs font-medium tracking-wide text-emerald-400 mb-3">
              24 часа от задачи до показа
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-50 mb-8">
              Пять шагов рабочего цикла
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TIMELINE_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-[#080B0E] p-6"
                >
                  <div className="text-xs font-mono text-emerald-400 mb-2">
                    {item.step} · {item.duration}
                  </div>
                  <h3 className="text-base font-bold text-zinc-50 mb-2">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-zinc-400">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Mythic Code Split-Compare */}
      <section
        id="handoff"
        className="relative bg-[#030406] text-zinc-100 py-24 lg:py-36 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1040px] px-6">
          <ScrollReveal className="mx-auto max-w-2xl text-center mb-12">
            <p className="text-xs font-medium tracking-wide text-emerald-400 mb-3">
              Передача в разработку
            </p>
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-zinc-50 mb-4">
              Компонент в коде вместо статичной картинки
            </h2>
            <p className="text-base leading-relaxed text-zinc-400">
              Потяните зелёный разделитель или кликните в любую часть блока, чтобы сравнить статичный макет и готовый код.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.06}>
            <div
              ref={splitBoxRef}
              role="slider"
              tabIndex={0}
              aria-label="Сравнение статики и кода"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={splitPct}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  setSplitPct((v) => Math.max(4, v - 6));
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  setSplitPct((v) => Math.min(96, v + 6));
                }
              }}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setIsDraggingSplit(true);
                updateSplitFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!isDraggingSplit) return;
                updateSplitFromClientX(e.clientX);
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
                setIsDraggingSplit(false);
              }}
              onPointerCancel={() => setIsDraggingSplit(false)}
              className="relative cursor-ew-resize select-none touch-none overflow-hidden rounded-2xl border border-white/10 bg-[#07090C] min-h-[260px] shadow-[0_28px_80px_-28px_rgba(16,185,129,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              {/* Static mockup side (muted shadow) */}
              <div className="p-6 lg:p-10 font-mono text-xs text-zinc-500">
                <div className="pb-4 mb-4 border-b border-white/10 flex justify-between">
                  <span>Статичный макет</span>
                  <span>4–6 дней на вёрстку</span>
                </div>
                <pre className="leading-relaxed whitespace-pre-wrap">{`Комментарии к картинке:
- Отступ 24px сверху, 16px между блоками
- Состояние ошибки возьмите из соседнего фрейма
- В соседнем продукте блок придётся рисовать заново`}</pre>
              </div>

              {/* Illuminated reusable component code side */}
              <div
                className="pointer-events-none absolute inset-0 bg-[#06120D] void-grid p-6 lg:p-10 font-mono text-xs text-zinc-100 border-r-2 border-emerald-400 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
              >
                <div className="pb-4 mb-4 border-b border-emerald-500/25 flex justify-between text-emerald-400">
                  <span>Готовый компонент в коде</span>
                  <span>1–2 дня до релиза</span>
                </div>
                <pre className="leading-relaxed whitespace-pre-wrap text-emerald-50">{`import { OfferBlock, StateMatrix } from '@design-system/blocks';

export function ProductOffer({ theme, status }: Props) {
  return <OfferBlock theme={theme} states={<StateMatrix status={status} />} />;
}`}</pre>
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-y-0 z-10 w-6 -ml-3 flex justify-center cursor-ew-resize"
                style={{ left: `${splitPct}%` }}
              >
                <div className="h-full w-0.5 bg-emerald-400 shadow-[0_0_14px_rgba(16,185,129,0.85)]" />
                <div
                  className={`absolute top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-zinc-950 shadow-[0_0_24px_rgba(16,185,129,0.7)] transition-transform duration-150 ${
                    isDraggingSplit ? 'scale-110 bg-emerald-400' : 'hover:scale-105'
                  }`}
                >
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
