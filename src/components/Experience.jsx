import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Users, Calendar, MapPin, FileText } from 'lucide-react';
import { experiences } from '../data/portfolio';
import { EASE_SMOOTH, SectionHeading } from './MotionPrimitives';

const FILTERS = ['All', 'Internship', 'Leadership'];

export default function Experience({ onPreviewFile }) {
  const [filter, setFilter] = useState('All');
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const filtered =
    filter === 'All'
      ? experiences
      : experiences.filter((exp) => exp.type === filter);

  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12">
          <div className="[&>div]:mb-0">
            <SectionHeading
              eyebrow="Experience &amp; Leadership"
              title="Internships, campus clubs &amp; direction"
              subtitle="Hands-on engineering programs alongside active leadership roles."
            />
          </div>

          {/* Animated filter tabs */}
          <div className="inline-flex w-fit items-center gap-1 rounded-full border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 p-1 backdrop-blur-md">
            {FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="expFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500 to-blue-600"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scroll-linked vertical timeline */}
        <div ref={containerRef} className="relative pl-6 sm:pl-10">
          {/* Background track */}
          <div className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-800" />
          {/* Animated gradient fill */}
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-500"
          />

          <div className="space-y-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => {
                const Icon = item.type === 'Internship' ? Briefcase : Users;
                return (
                  <motion.div
                    layout
                    key={`${item.role}-${item.org}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                    className="relative"
                  >
                    {/* Timeline dot */}
                    <span className="absolute -left-[22px] sm:-left-[33px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-sky-500 bg-slate-50 dark:bg-[#0B0F19]">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    </span>

                    <div className="glass-card rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:border-sky-500/40 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sky-500/5">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-3.5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 border border-sky-500/20">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                              {item.role}
                            </h3>
                            <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
                              {item.org}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-semibold border ${
                              item.type === 'Internship'
                                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                                : 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                            }`}
                          >
                            {item.type}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {item.period}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                        {item.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500/80" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      {(item.badge || item.proofFile) && (
                        <div className="mt-4 flex flex-wrap items-center gap-3 pt-3 border-t border-slate-200/70 dark:border-slate-800/80">
                          {item.badge && (
                            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                              {item.badge}
                            </span>
                          )}
                          {item.proofFile && onPreviewFile && (
                            <button
                              onClick={() =>
                                onPreviewFile({
                                  title: `${item.role} — ${item.org}`,
                                  file: item.proofFile,
                                })
                              }
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                            >
                              <FileText className="h-3.5 w-3.5" />
                              View Proof / Letter
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
