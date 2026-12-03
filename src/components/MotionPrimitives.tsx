import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';

export function ScrollReveal({
  children,
  delay = 0,
  y = 20,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 3D perspective tilt-up unfold driven directly by scroll position.
 */
export function PerspectiveUnfold({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'start 30%'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const rotateX = useTransform(smooth, [0, 1], [12, 0]);
  const scale = useTransform(smooth, [0, 1], [0.93, 1]);
  const y = useTransform(smooth, [0, 1], [28, 0]);

  return (
    <div ref={ref} style={{ perspective: 1200 }} className={className}>
      <motion.div
        style={reduce ? undefined : { rotateX, scale, y }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Curtain clip-path expansion on scroll: expands from cropped frame to crisp full frame.
 */
export function CurtainReveal({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'center 52%'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 115, damping: 24 });
  const clipPath = useTransform(
    smooth,
    [0, 1],
    ['inset(8% 10% 8% 10% round 28px)', 'inset(0% 0% 0% 0% round 16px)']
  );
  const scale = useTransform(smooth, [0, 1], [1.06, 1]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={reduce ? undefined : { clipPath, scale }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
