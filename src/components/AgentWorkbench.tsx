import { Check, CheckSquare, Play, RotateCcw, Square } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { useMemo, useState } from 'react';
import {
  AGENTS,
  type AgentId,
  CROSS_PRODUCT_PREVIEWS,
  EDGE_STATES,
  type EdgeStateKey,
  PERSONA_REVIEWS,
  UX_COPY_TONES,
} from '../data/presentationData';
import { PerspectiveUnfold, ScrollReveal } from './MotionPrimitives';

const QA_CHECKS = [
  { id: 'contrast', label: 'Контраст WCAG AA (≥ 4.5:1)' },
  { id: 'touch', label: 'Тач-зоны и кнопки (≥ 44px)' },
  { id: 'tokens', label: 'Токены библиотеки вместо хардкода' },
  { id: 'states', label: 'Состояния загрузки и ошибок' },
];

const PRODUCT_LABEL_COLOR: Record<'core' | 'b2b' | 'partner', string> = {
  core: 'text-emerald-400',
  b2b: 'text-sky-400',
  partner: 'text-amber-400',
};

export function AgentWorkbench() {
  const [activeAgent, setActiveAgent] = useState<AgentId>('prototype');
  const [protoTariff, setProtoTariff] = useState<'base' | 'pro'>('pro');
  const [protoPeriod, setProtoPeriod] = useState<number>(6);
  const [protoSubmitted, setProtoSubmitted] = useState<boolean>(false);

  const [selectedScreenIdx, setSelectedScreenIdx] = useState<number>(0);
  const [productId, setProductId] = useState<'core' | 'b2b' | 'partner'>('core');
  const [blockDensity, setBlockDensity] = useState<'compact' | 'spacious'>('spacious');
  const [edgeKey, setEdgeKey] = useState<EdgeStateKey>('happy');
  const [personaId, setPersonaId] = useState<'newcomer' | 'skeptic' | 'rusher'>('newcomer');
  const [personaApplied, setPersonaApplied] = useState<boolean>(false);
  const [toneId, setToneId] = useState<'clear' | 'compact' | 'b2b'>('clear');
  const [motionPreset, setMotionPreset] = useState<'snappy' | 'gentle' | 'reduced'>('snappy');
  const [motionTick, setMotionTick] = useState<number>(0);
  const [qaChecked, setQaChecked] = useState<string[]>(['contrast', 'tokens', 'states']);

  const reduce = useReducedMotion();
  const mouseX = useMotionValue(420);
  const mouseY = useMotionValue(220);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28 });
  const stageGlow = useMotionTemplate`radial-gradient(360px circle at ${smoothX}px ${smoothY}px, rgba(16, 185, 129, 0.09), transparent 70%)`;

  const currentAgent = useMemo(
    () => AGENTS.find((a) => a.id === activeAgent) ?? AGENTS[0],
    [activeAgent]
  );
  const activeEdge = useMemo(
    () => EDGE_STATES.find((s) => s.key === edgeKey) ?? EDGE_STATES[0],
    [edgeKey]
  );
  const activePersona = useMemo(
    () => PERSONA_REVIEWS.find((p) => p.id === personaId) ?? PERSONA_REVIEWS[0],
    [personaId]
  );
  const activeProduct = useMemo(
    () => CROSS_PRODUCT_PREVIEWS.find((p) => p.id === productId) ?? CROSS_PRODUCT_PREVIEWS[0],
    [productId]
  );
  const activeTone = useMemo(
    () => UX_COPY_TONES.find((t) => t.id === toneId) ?? UX_COPY_TONES[0],
    [toneId]
  );

  const protoPrice = useMemo(() => {
    const monthly = protoTariff === 'pro' ? 18900 : 9500;
    const discount = protoPeriod >= 6 ? 0.85 : 1;
    return Math.round(monthly * protoPeriod * discount);
  }, [protoTariff, protoPeriod]);

  const toggleQa = (id: string) => {
    setQaChecked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const flowScreens = [
    'Вход',
    'Сценарий',
    'Параметры',
    'Расчёт',
    'Условия',
    'Документы',
    'Проверка',
    'Финал',
    'Пустой экран',
    'Ошибка API',
  ];

  return (
    <section
      id="agents"
      className="relative bg-[#030406] text-zinc-100 py-24 lg:py-36 border-t border-white/10"
    >
      {/* Subtle nocturnal aura above the studio console */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-[1160px] px-6">
        <ScrollReveal className="mx-auto max-w-2xl text-center mb-14 lg:mb-16">
          <p className="text-xs font-medium tracking-wide text-emerald-400 mb-3">
            Восемь ролей в тени
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-zinc-50 mb-4">
            Каждый агент закрывает свой участок
          </h2>
          <p className="text-base leading-relaxed text-zinc-400">
            Выберите любого из 8 невидимых агентов слева, чтобы проверить живой результат в окне справа.
          </p>
        </ScrollReveal>

        <PerspectiveUnfold>
          <div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              mouseX.set(e.clientX - rect.left);
              mouseY.set(e.clientY - rect.top);
            }}
            className="relative mx-auto max-w-[1040px] overflow-hidden rounded-2xl border border-white/10 bg-[#080B0E] shadow-[0_32px_90px_-30px_rgba(16,185,129,0.22)]"
          >
            {!reduce && (
              <motion.div
                aria-hidden="true"
                style={{ background: stageGlow }}
                className="pointer-events-none absolute inset-0"
              />
            )}

            {/* Minimalist dark obsidian header */}
            <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-[#0B0F13] px-5 py-3.5 text-xs">
              <span className="font-medium text-zinc-300">Теневая среда · 8 агентов</span>
              <span className="font-mono text-emerald-400 tabular-nums">
                {currentAgent.speedSummary}
              </span>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 min-h-[450px]">
              {/* Left dark rail */}
              <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#050709] p-3 space-y-1">
                {AGENTS.map((agent) => {
                  const selected = agent.id === activeAgent;
                  return (
                    <button
                      key={agent.id}
                      type="button"
                      onClick={() => setActiveAgent(agent.id)}
                      className={`relative w-full text-left rounded-lg px-3.5 py-2.5 text-sm transition-colors flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                        selected ? 'text-white font-semibold' : 'text-zinc-400 hover:text-zinc-100'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="harness-agent-active"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#0E1612] border border-emerald-500/45 shadow-[0_0_24px_-8px_rgba(16,185,129,0.45)]"
                        />
                      )}
                      <span className="relative z-10 truncate">
                        {agent.index}. {agent.name}
                      </span>
                      <span
                        className={`relative z-10 font-mono text-[11px] shrink-0 tabular-nums ${
                          selected ? 'text-emerald-400' : 'text-zinc-500'
                        }`}
                      >
                        {agent.speedSummary}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right interactive stage */}
              <div className="lg:col-span-8 p-6 lg:p-10 flex flex-col justify-between bg-[#080B0E]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAgent}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-xl lg:text-2xl font-bold text-zinc-50">
                        {currentAgent.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400 max-w-xl">
                        {currentAgent.tagline}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#050709]/95 void-grid p-5 lg:p-6">
                      {activeAgent === 'prototype' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                          <div className="space-y-4">
                            <div className="inline-flex rounded-lg border border-white/10 bg-[#0B0F13] p-1 w-full">
                              <button
                                type="button"
                                onClick={() => {
                                  setProtoTariff('base');
                                  setProtoSubmitted(false);
                                }}
                                className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                                  protoTariff === 'base'
                                    ? 'bg-emerald-600 text-white'
                                    : 'text-zinc-400 hover:text-zinc-200'
                                }`}
                              >
                                Базовый
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setProtoTariff('pro');
                                  setProtoSubmitted(false);
                                }}
                                className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                                  protoTariff === 'pro'
                                    ? 'bg-emerald-600 text-white'
                                    : 'text-zinc-400 hover:text-zinc-200'
                                }`}
                              >
                                Расширенный
                              </button>
                            </div>
                            <div>
                              <div className="flex justify-between text-xs text-zinc-400 mb-1.5">
                                <span>Срок</span>
                                <span className="font-mono font-semibold text-zinc-100 tabular-nums">
                                  {protoPeriod} мес.
                                </span>
                              </div>
                              <input
                                type="range"
                                aria-label="Срок в месяцах"
                                min={1}
                                max={12}
                                value={protoPeriod}
                                onChange={(e) => {
                                  setProtoPeriod(Number(e.target.value));
                                  setProtoSubmitted(false);
                                }}
                                className="w-full accent-emerald-500 cursor-pointer"
                              />
                            </div>
                          </div>

                          <div className="rounded-xl border border-white/10 bg-[#0B0F13] p-4">
                            <div className="text-xs text-zinc-400">Живой расчёт</div>
                            <div className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
                              {protoPrice.toLocaleString('ru-RU')} ₽
                            </div>
                            <div className="mt-3 flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setProtoSubmitted(true)}
                                className="flex-1 rounded-lg bg-emerald-600 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
                              >
                                {protoSubmitted ? 'Проверено' : 'Проверить сценарий'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setProtoSubmitted(false)}
                                aria-label="Сбросить"
                                className="rounded-lg border border-white/15 bg-[#050709] p-2 text-zinc-400 hover:text-white transition-colors"
                              >
                                <RotateCcw className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeAgent === 'layouts' && (
                        <div>
                          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                            {flowScreens.map((scr, idx) => (
                              <button
                                key={scr}
                                type="button"
                                onClick={() => setSelectedScreenIdx(idx)}
                                className={`rounded-lg border p-2.5 text-left transition-colors ${
                                  selectedScreenIdx === idx
                                    ? 'border-emerald-500/60 bg-[#0E1612] text-white'
                                    : 'border-white/10 bg-[#0B0F13] text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                                }`}
                              >
                                <div className="font-mono text-[11px] text-emerald-400 tabular-nums">
                                  {String(idx + 1).padStart(2, '0')}
                                </div>
                                <div className="mt-1 text-xs font-medium">{scr}</div>
                              </button>
                            ))}
                          </div>
                          <div className="mt-4 text-xs text-zinc-400">
                            Выбран экран:{' '}
                            <strong className="text-zinc-100">{flowScreens[selectedScreenIdx]}</strong>{' '}
                            · Единая сетка 12 колонок
                          </div>
                        </div>
                      )}

                      {activeAgent === 'components' && (
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="inline-flex rounded-lg border border-white/10 bg-[#0B0F13] p-0.5">
                              {CROSS_PRODUCT_PREVIEWS.map((prod) => (
                                <button
                                  key={prod.id}
                                  type="button"
                                  onClick={() => setProductId(prod.id)}
                                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                                    productId === prod.id
                                      ? 'bg-emerald-600 text-white'
                                      : 'text-zinc-400 hover:text-zinc-200'
                                  }`}
                                >
                                  {prod.label}
                                </button>
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setBlockDensity((d) => (d === 'compact' ? 'spacious' : 'compact'))
                              }
                              className="rounded-md border border-white/15 bg-[#0B0F13] px-2.5 py-1 text-xs font-medium text-zinc-300 hover:border-white/30 transition-colors"
                            >
                              Отступы: {blockDensity === 'compact' ? 'Компакт' : 'Воздух'}
                            </button>
                          </div>

                          <motion.div
                            layout
                            className={`rounded-xl border transition-all ${activeProduct.surfaceClass} ${
                              blockDensity === 'compact' ? 'p-4' : 'p-6'
                            }`}
                          >
                            <div className="flex items-baseline justify-between gap-4">
                              <div>
                                <div
                                  className={`text-xs font-medium ${PRODUCT_LABEL_COLOR[activeProduct.id]}`}
                                >
                                  {activeProduct.label}
                                </div>
                                <div className="mt-0.5 text-base font-semibold text-zinc-50">
                                  {activeProduct.cardTitle}
                                </div>
                              </div>
                              <div className="font-mono text-base font-bold text-white tabular-nums">
                                {activeProduct.cardMetric}
                              </div>
                            </div>
                            <p className="mt-2 text-xs text-zinc-400">{activeProduct.cardSub}</p>
                          </motion.div>
                        </div>
                      )}

                      {activeAgent === 'edge_cases' && (
                        <div className="space-y-4">
                          <div className="flex flex-wrap gap-1.5">
                            {EDGE_STATES.map((st) => (
                              <button
                                key={st.key}
                                type="button"
                                onClick={() => setEdgeKey(st.key)}
                                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                                  edgeKey === st.key
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-[#0B0F13] border border-white/10 text-zinc-400 hover:text-zinc-100'
                                }`}
                              >
                                {st.label}
                              </button>
                            ))}
                          </div>
                          <div className="rounded-xl border border-white/10 bg-[#0B0F13] p-4">
                            <div className="text-xs font-mono text-emerald-400 mb-1">
                              {activeEdge.badgeText}
                            </div>
                            <div className="text-sm font-semibold text-zinc-50">
                              {activeEdge.title}
                            </div>
                            <p className="mt-1 text-xs text-zinc-400">{activeEdge.body}</p>
                          </div>
                        </div>
                      )}

                      {activeAgent === 'review' && (
                        <div className="space-y-4">
                          <div className="inline-flex rounded-lg border border-white/10 bg-[#0B0F13] p-0.5">
                            {PERSONA_REVIEWS.map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => {
                                  setPersonaId(p.id);
                                  setPersonaApplied(false);
                                }}
                                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                                  personaId === p.id
                                    ? 'bg-emerald-600 text-white'
                                    : 'text-zinc-400 hover:text-zinc-200'
                                }`}
                              >
                                {p.name.split(' ')[0]}
                              </button>
                            ))}
                          </div>
                          <div className="rounded-xl border border-white/10 bg-[#0B0F13] p-4 space-y-3">
                            <p className="text-xs text-zinc-300 leading-relaxed">
                              {activePersona.finding}
                            </p>
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
                              <span className="text-xs font-medium text-zinc-100">
                                Кнопка: «
                                {personaApplied ? activePersona.afterBtn : activePersona.beforeBtn}»
                              </span>
                              <button
                                type="button"
                                onClick={() => setPersonaApplied((v) => !v)}
                                className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-500 transition-colors"
                              >
                                {personaApplied ? 'Откатить' : 'Применить правку'}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeAgent === 'ux_copy' && (
                        <div className="space-y-4">
                          <div className="inline-flex rounded-lg border border-white/10 bg-[#0B0F13] p-0.5">
                            {UX_COPY_TONES.map((tone) => (
                              <button
                                key={tone.id}
                                type="button"
                                onClick={() => setToneId(tone.id)}
                                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                                  toneId === tone.id
                                    ? 'bg-emerald-600 text-white'
                                    : 'text-zinc-400 hover:text-zinc-200'
                                }`}
                              >
                                {tone.label}
                              </button>
                            ))}
                          </div>
                          <div className="rounded-xl border border-white/10 bg-[#0B0F13] p-4">
                            <div className="text-sm font-semibold text-zinc-50">
                              {activeTone.headline}
                            </div>
                            <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                              {activeTone.body}
                            </p>
                            <span className="mt-3 inline-flex rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white">
                              {activeTone.cta}
                            </span>
                          </div>
                        </div>
                      )}

                      {activeAgent === 'motion' && (
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="inline-flex rounded-lg border border-white/10 bg-[#0B0F13] p-0.5">
                              {[
                                { id: 'snappy', label: '180мс' },
                                { id: 'gentle', label: '420мс' },
                                { id: 'reduced', label: 'Reduced' },
                              ].map((preset) => (
                                <button
                                  key={preset.id}
                                  type="button"
                                  onClick={() => {
                                    setMotionPreset(preset.id as 'snappy' | 'gentle' | 'reduced');
                                    setMotionTick((t) => t + 1);
                                  }}
                                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                                    motionPreset === preset.id
                                      ? 'bg-emerald-600 text-white'
                                      : 'text-zinc-400 hover:text-zinc-200'
                                  }`}
                                >
                                  {preset.label}
                                </button>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={() => setMotionTick((t) => t + 1)}
                              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
                            >
                              <Play className="h-3 w-3" />
                              <span>Тест</span>
                            </button>
                          </div>
                          <div className="h-12 rounded-lg border border-white/10 bg-[#0B0F13] px-2 flex items-center overflow-hidden">
                            <motion.div
                              animate={{ x: motionTick % 2 === 1 ? 180 : 0 }}
                              transition={
                                motionPreset === 'reduced'
                                  ? { duration: 0.001 }
                                  : motionPreset === 'gentle'
                                    ? { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
                                    : { duration: 0.18, ease: [0.16, 1, 0.3, 1] }
                              }
                              className="h-8 w-24 rounded-md bg-emerald-600 shadow-[0_0_20px_-4px_rgba(16,185,129,0.65)] flex items-center justify-center text-xs font-semibold text-white"
                            >
                              Блок
                            </motion.div>
                          </div>
                        </div>
                      )}

                      {activeAgent === 'handoff_qa' && (
                        <div className="space-y-2">
                          {QA_CHECKS.map((chk) => {
                            const ok = qaChecked.includes(chk.id);
                            return (
                              <button
                                key={chk.id}
                                type="button"
                                onClick={() => toggleQa(chk.id)}
                                className={`w-full text-left rounded-lg border p-3 flex items-center gap-3 transition-colors ${
                                  ok
                                    ? 'border-emerald-500/40 bg-[#0E1612]'
                                    : 'border-white/10 bg-[#0B0F13] hover:border-white/25'
                                }`}
                              >
                                {ok ? (
                                  <CheckSquare className="h-4 w-4 text-emerald-400 shrink-0" />
                                ) : (
                                  <Square className="h-4 w-4 text-zinc-500 shrink-0" />
                                )}
                                <span className="text-xs font-medium text-zinc-100">{chk.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2.5 text-xs text-zinc-400">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>
                    <strong className="text-zinc-100">Человек отвечает за: </strong>
                    {currentAgent.humanRole.toLowerCase()}.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </PerspectiveUnfold>
      </div>
    </section>
  );
}
