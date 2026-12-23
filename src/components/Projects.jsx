import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ArrowUpRight, FolderGit2, Star, Calendar } from 'lucide-react';
import { projects } from '../data/portfolio';
import { EASE_SMOOTH, SectionHeading } from './MotionPrimitives';

const CATEGORIES = ['All', 'Featured', 'AI / Full Stack', 'Backend', 'Systems & CLI'];

function ProjectCard({ project }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, hovering: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      hovering: true,
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.97 }}
      transition={{ duration: 0.35, ease: EASE_SMOOTH }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePos((p) => ({ ...p, hovering: false }))}
      className="group glass-card relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:border-sky-500/45 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-500/10"
    >
      {/* Subtle mouse-tracking radial spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: mousePos.hovering ? 1 : 0,
          background: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.12), transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 border border-sky-500/20 transition-transform duration-300 group-hover:scale-110">
          <FolderGit2 className="h-5 w-5" />
        </div>
        <div className="flex items-center gap-2">
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-600 dark:text-amber-300">
              <Star className="h-3 w-3 fill-current" />
              Featured
            </span>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title} on GitHub`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 transition hover:border-sky-500 hover:text-sky-500"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="relative z-10 mt-5 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-mono text-sky-600 dark:text-sky-400">
            {project.category}
          </span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {project.date}
          </span>
        </div>

        <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {project.subtitle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.summary}
        </p>

        {project.highlights?.length > 0 && (
          <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500/80" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="relative z-10 mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800/80">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-800/70 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 dark:text-sky-400 transition hover:gap-2.5"
        >
          View Repository
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = projects.filter((p) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Featured') return p.featured;
    return p.category === activeCategory;
  });

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
          <div className="[&>div]:mb-0">
            <SectionHeading
              eyebrow="Projects"
              title="Selected builds &amp; GitHub repositories"
              subtitle="Backend APIs, AI assistants, Linux automation scripts, and collaborative repos."
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-2xl sm:rounded-full border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 p-1 backdrop-blur-md w-fit">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500 to-blue-600"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
