import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  ExternalLink,
  Eye,
  Trophy,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { achievements, certifications } from '../data/portfolio';
import {
  EASE_SMOOTH,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
} from './MotionPrimitives';

const CERT_FILTERS = ['All', 'Core', 'Cloud & Systems', 'AI & Data', 'Campus & Events'];

export default function Certifications({ onPreviewFile }) {
  const [filter, setFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    filter === 'All'
      ? certifications
      : certifications.filter((c) => c.category === filter);

  const visibleCerts = showAll || filter !== 'All' ? filtered : filtered.slice(0, 9);

  return (
    <section id="certifications" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
          <div className="[&>div]:mb-0">
            <SectionHeading
              eyebrow="Certifications &amp; Awards"
              title="Verified credentials &amp; honors"
              subtitle="Click any certificate to preview the original document or badge."
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-2xl sm:rounded-full border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 p-1 backdrop-blur-md w-fit">
            {CERT_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="certFilterPill"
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

        {/* Certificates Grid */}
        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCerts.map((cert) => (
              <motion.div
                layout
                key={`${cert.title}-${cert.issuer}`}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                className="group glass-card flex flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:border-sky-500/45 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sky-500/5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 border border-sky-500/20">
                      {cert.badge ? (
                        <BadgeCheck className="h-4.5 w-4.5" />
                      ) : (
                        <Award className="h-4.5 w-4.5" />
                      )}
                    </div>
                    {cert.badge && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${
                          cert.badge.includes('Silver')
                            ? 'border-amber-500/35 bg-amber-500/10 text-amber-600 dark:text-amber-300'
                            : cert.badge === 'Certified'
                            ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                            : 'border-indigo-500/35 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                        }`}
                      >
                        {cert.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3.5 text-sm font-bold leading-snug text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-sky-600 dark:text-sky-400">
                    {cert.issuer}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {cert.date}
                  </p>

                  {cert.score && (
                    <div className="mt-2.5 inline-flex items-center rounded-md border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200">
                      Score: {cert.score}
                    </div>
                  )}

                  {cert.credentialId && (
                    <p className="mt-2 font-mono text-[10px] text-slate-500 truncate">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-3 pt-3 border-t border-slate-200/70 dark:border-slate-800/80">
                  {cert.file && (
                    <button
                      onClick={() =>
                        onPreviewFile({ title: cert.title, file: cert.file })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Preview
                    </button>
                  )}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-sky-500"
                    >
                      <ExternalLink className="h-3 w-3" />
                      Verify
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Expand / collapse button when viewing All */}
        {filter === 'All' && filtered.length > 9 && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 px-5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition hover:border-sky-500 hover:text-sky-500"
            >
              {showAll ? (
                <>
                  Show Less
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  Show All {filtered.length} Certificates
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Achievements Highlight Strip */}
        <div className="mt-20">
          <div className="mb-6 flex items-center gap-2.5">
            <Trophy className="h-5 w-5 text-amber-500" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Achievements &amp; Highlights
            </h3>
          </div>

          <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((item) => (
              <StaggerItem key={item.title}>
                <div className="glass-card flex h-full flex-col justify-between rounded-2xl p-5 transition hover:border-amber-500/40 hover:-translate-y-0.5">
                  <div>
                    <span className="inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-300">
                      {item.tag}
                    </span>
                    <h4 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                  {item.proofFile && (
                    <button
                      onClick={() =>
                        onPreviewFile({ title: item.title, file: item.proofFile })
                      }
                      className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Proof
                    </button>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
