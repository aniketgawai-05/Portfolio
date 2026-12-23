import { motion } from 'framer-motion';

// Balanced, silky easing curve — smooth without feeling sluggish or flashy.
export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = { once: true, amount: 'some' };

/**
 * Scroll-triggered entrance wrapper (fade + subtle upward glide).
 */
export function Reveal({ children, delay = 0, y = 22, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.55, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container for grids of cards / badges.
 */
export function StaggerGrid({ children, className = '', stagger = 0.07 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.5, ease: EASE_SMOOTH },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Consistent animated section header with subtle accent line draw.
 */
export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-12 max-w-2xl">
      <Reveal y={14}>
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sky-500 dark:text-sky-400">
          <span className="h-px w-6 bg-sky-500/70" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08} y={18}>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.14} y={14}>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
