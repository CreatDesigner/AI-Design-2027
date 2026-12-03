import { Check, CheckSquare, ChevronDown, Copy, Rocket, SlidersHorizontal, Square } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { CLOSING_IMAGE, PILOT_CHECKLIST, RISK_ITEMS } from '../data/presentationData';
import { ScrollReveal } from './MotionPrimitives';

interface PilotClosingProps {
  onLaunchPilot: () => void;
}

export function PilotClosing({ onLaunchPilot }: PilotClosingProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>(['feature']);
  const [openRiskId, setOpenRiskId] = useState<string>('');
  const [showBriefEditor, setShowBriefEditor] = useState<boolean>(false);
  const [teamName, setTeamName] = useState<string>('Продуктовая команда');
  const [featureName, setFeatureName] = useState<string>('Пилот на компонентах');
  const [copied, setCopied] = useState<boolean>(false);
  const [imgErr, setImgErr] = useState<boolean>(false);

  const pilotRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: pilotRef,
    offset: ['start end', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24 });
  const bgScale = useTransform(smooth, [0, 1], [1.14, 1]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const readinessFraction = checkedIds.length / PILOT_CHECKLIST.length;

  const executiveMemo = useMemo(() => {
    return [
      `ПИЛОТ «ДИЗАЙНЕР 2027 · 8 АГЕНТОВ · СКОРОСТЬ ×2 · ДЕТАЛИЗАЦИЯ ×4»`,
      `Команда: ${teamName || 'Не указана'} · Фича: ${featureName || 'Не указана'}`,
      ``,
      ...PILOT_CHECKLIST.map(
        (c) => `${checkedIds.includes(c.id) ? '[x]' : '[ ]'} ${c.title}`
      ),
    ].join('\n');
  }, [checkedIds, featureName, teamName]);

  const handleCopyMemo = async () => {
    try {
      await navigator.clipboard.writeText(executiveMemo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <>
      {/* Quiet, collapsed Risk Accordion in dark mythic obsidian */}
      <section className="bg-[#030406] text-zinc-100 py-20 lg:py-28 border-t border-white/10">
        <div className="mx-auto max-w-[840px] px-6">
          <ScrollReveal className="mb-8 text-center">
            <p className="text-xs font-medium tracking-wide text-emerald-400 mb-2">
              Риски под контролем
            </p>
            <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-zinc-50">
              Как страхуем качество и сроки
            </h2>
          </ScrollReveal>

          <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#080B0E] overflow-hidden">
            {RISK_ITEMS.map((item) => {
              const isOpen = openRiskId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenRiskId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left hover:bg-white/[0.03] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-400"
                  >
                    <span className="text-sm lg:text-base font-medium text-zinc-100">{item.risk}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-emerald-400 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-4 text-sm text-zinc-400 leading-relaxed">
                          {item.mitigation}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Finale & 1-Click Pilot Brief */}
      <section
        ref={pilotRef}
        id="pilot"
        className="relative overflow-hidden bg-[#030406] text-zinc-100 py-24 lg:py-36 border-t border-white/10"
      >
        {!imgErr && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.img
              src={CLOSING_IMAGE}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setImgErr(true)}
              style={reduce ? undefined : { scale: bgScale }}
              className="h-full w-full object-cover opacity-20 will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#030406] via-[#030406]/85 to-[#030406]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.1),transparent_65%)]" />
          </div>
        )}

        <div className="relative mx-auto max-w-[760px] px-6 text-center">
          <ScrollReveal>
            <p className="text-xs font-medium tracking-wide text-emerald-400 mb-3">
              Запуск пилота
            </p>
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-zinc-50 mb-4">
              Начнём с одной задачи
            </h2>
            <p className="text-base text-zinc-400 md:whitespace-nowrap mx-auto mb-10">
              Выберите условия для старта и скопируйте готовый бриф для команды.
            </p>
          </ScrollReveal>

          <ScrollReveal
            delay={0.08}
            className="rounded-2xl border border-white/10 bg-[#080B0E]/95 backdrop-blur-sm p-6 lg:p-8 text-left shadow-[0_32px_90px_-30px_rgba(16,185,129,0.22)]"
          >
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
              <span>Готовность к старту</span>
              <span className="font-mono text-emerald-400 tabular-nums">
                {checkedIds.length} из {PILOT_CHECKLIST.length}
              </span>
            </div>

            <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-800 mb-6">
              <motion.div
                initial={false}
                animate={{ scaleX: readinessFraction }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                className="h-full w-full origin-left bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.75)]"
              />
            </div>

            <div className="space-y-2.5">
              {PILOT_CHECKLIST.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    className={`w-full text-left rounded-xl border p-4 flex items-center gap-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      checked
                        ? 'border-emerald-500/60 bg-emerald-950/30'
                        : 'border-white/10 bg-[#050709]/80 hover:border-white/25'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="h-5 w-5 text-emerald-400 shrink-0" />
                    ) : (
                      <Square className="h-5 w-5 text-zinc-500 shrink-0" />
                    )}
                    <span className="text-sm font-medium text-zinc-100">{item.title}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence initial={false}>
              {showBriefEditor && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      aria-label="Команда"
                      type="text"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      placeholder="Команда"
                      className="rounded-lg border border-white/15 bg-[#030406] px-3 py-2 text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none"
                    />
                    <input
                      aria-label="Пилотная фича"
                      type="text"
                      value={featureName}
                      onChange={(e) => setFeatureName(e.target.value)}
                      placeholder="Пилотная фича"
                      className="rounded-lg border border-white/15 bg-[#030406] px-3 py-2 text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={handleCopyMemo}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-100 hover:border-white/30 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Бриф скопирован' : 'Скопировать бриф'}</span>
              </motion.button>

              <button
                type="button"
                onClick={() => setShowBriefEditor((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{showBriefEditor ? 'Скрыть поля' : 'Указать команду и фичу'}</span>
              </button>
            </div>
          </ScrollReveal>

          {/* Final Launch Trigger positioned below the bottom card */}
          <ScrollReveal delay={0.14} className="mt-12 flex justify-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onLaunchPilot}
              className="inline-flex items-center gap-2.5 rounded-xl bg-emerald-600 px-8 py-4 text-base font-semibold text-white shadow-[0_0_40px_-8px_rgba(16,185,129,0.7)] hover:bg-emerald-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Rocket className="h-5 w-5" />
              <span>Запустить пилот</span>
            </motion.button>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
