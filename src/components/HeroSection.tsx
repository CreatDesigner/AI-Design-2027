import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useRef } from 'react';

const HERO_FACTS = [
  { figure: '8', label: 'Невидимых агентов в связке' },
  { figure: '×2', label: 'Скорость полного цикла задачи' },
  { figure: '×4', label: 'Детализация и сборка компонентов' },
  { figure: '24 ч', label: 'От постановки до живого показа' },
];

const PHANTOM_NODES = Array.from({ length: 8 }, (_, idx) => {
  const angle = (idx / 8) * Math.PI * 2 - Math.PI / 2;
  return {
    id: `0${idx + 1}`,
    x: 240 + Math.cos(angle) * 185,
    y: 240 + Math.sin(angle) * 185,
  };
});

interface HeroSectionProps {
  onEnterContour: () => void;
}

export function HeroSection({ onEnterContour }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
  const scale = useTransform(smooth, [0, 1], [1, 0.9]);
  const opacity = useTransform(smooth, [0, 0.85], [1, 0]);
  const y = useTransform(smooth, [0, 1], [0, -48]);

  // Cursor-tracked nocturnal flashlight revealing hidden grid & invisible agents
  const mouseX = useMotionValue(540);
  const mouseY = useMotionValue(280);
  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 30 });
  const flashlightBg = useMotionTemplate`radial-gradient(480px circle at ${smoothX}px ${smoothY}px, rgba(16, 185, 129, 0.14), rgba(16, 185, 129, 0.03) 45%, transparent 75%)`;
  const gridMask = useMotionTemplate`radial-gradient(360px circle at ${smoothX}px ${smoothY}px, rgba(0,0,0,0.95), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const scrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative bg-[#030406] text-zinc-100 min-h-[calc(100vh-4rem)] flex flex-col justify-center py-16 lg:py-20 overflow-hidden"
    >
      {/* Hidden coordinate grid revealed only under cursor spotlight */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { WebkitMaskImage: gridMask, maskImage: gridMask }}
        className="pointer-events-none absolute inset-0 void-grid opacity-80"
      />

      {/* Nocturnal phosphor-emerald flashlight */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: flashlightBg }}
          className="pointer-events-none absolute inset-0"
        />
      )}

      {/* Subtle orbiting phantom 8-agent geometry in the deep background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-35"
      >
        <motion.svg
          viewBox="0 0 480 480"
          className="h-[520px] w-[520px] max-w-[92vw]"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="240"
            cy="240"
            r="185"
            fill="none"
            stroke="rgba(16,185,129,0.22)"
            strokeWidth="1"
            strokeDasharray="3 9"
          />
          <circle
            cx="240"
            cy="240"
            r="118"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
          {PHANTOM_NODES.map((node) => (
            <g key={node.id}>
              <line
                x1="240"
                y1="240"
                x2={node.x}
                y2={node.y}
                stroke="rgba(16,185,129,0.12)"
                strokeWidth="1"
              />
              <circle
                cx={node.x}
                cy={node.y}
                r="3.5"
                fill="#030406"
                stroke="#10B981"
                strokeWidth="1.25"
              />
            </g>
          ))}
        </motion.svg>
      </div>

      <motion.div
        style={reduce ? undefined : { scale, opacity, y }}
        className="relative z-10 mx-auto w-full max-w-[1040px] px-6 will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-medium tracking-wide text-emerald-400 mb-5">
            Теневая архитектура дизайна · 2027
          </p>

          <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-zinc-50 mb-6">
            Один дизайнер. Восемь невидимых агентов.
          </h1>

          <p className="mx-auto max-w-xl text-base lg:text-lg leading-relaxed text-zinc-400 mb-10">
            Агенты работают в тени, освобождая от рутины: скорость цикла ×2, детализация макетов ×4 с готовыми блоками для всех продуктов.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onEnterContour}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>Войти в цифровой контур</span>
              <ArrowDown className="h-4 w-4" />
            </motion.button>

            <button
              type="button"
              onClick={() => scrollTo('#agents')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>Раскрыть 8 агентов</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 border-t border-white/10 pt-8 gap-8 text-center"
        >
          {HERO_FACTS.map((item) => (
            <div key={item.label}>
              <div className="font-mono text-3xl lg:text-4xl font-bold tracking-tight text-zinc-50 tabular-nums">
                {item.figure}
              </div>
              <p className="mt-2 text-xs lg:text-sm text-zinc-400 leading-snug max-w-[180px] mx-auto">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
