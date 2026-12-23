import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { education, profile } from '../data/portfolio';
import { Reveal, SectionHeading, StaggerGrid, StaggerItem } from './MotionPrimitives';

function AnimatedCounter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1100;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      start = value * eased;
      setDisplay(start);
      if (progress < 1) requestAnimationFrame(tick);
    };
    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Building clean systems &amp; leading from the front"
          subtitle="A snapshot of my engineering mindset, academic background, and milestones."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Bio */}
          <div className="lg:col-span-7 space-y-4">
            {profile.about.map((para, idx) => (
              <Reveal key={idx} delay={idx * 0.08}>
                <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {para}
                </p>
              </Reveal>
            ))}

            {/* Animated Stats */}
            <StaggerGrid className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {profile.stats.map((stat) => (
                <StaggerItem key={stat.label}>
                  <div className="glass-card rounded-2xl p-4 text-center transition hover:border-sky-500/40 hover:-translate-y-0.5">
                    <div className="font-display text-2xl sm:text-3xl font-bold text-gradient">
                      <AnimatedCounter
                        value={stat.numeric}
                        decimals={stat.decimals || 0}
                        suffix={stat.suffix || ''}
                      />
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          {/* Education Card */}
          <div className="lg:col-span-5">
            {education.map((edu) => (
              <Reveal key={edu.institution} delay={0.12}>
                <div className="glass-card relative overflow-hidden rounded-2xl p-6 transition hover:border-sky-500/40">
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky-500/10 blur-2xl" />
                  <div className="relative">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 border border-sky-500/20">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <p className="mt-4 font-mono text-xs uppercase tracking-wider text-sky-500">
                      Education
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {edu.degree}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-sky-500" />
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-sky-500" />
                        {edu.location}
                      </span>
                    </div>

                    <div className="mt-4 inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      {edu.score}
                    </div>

                    <ul className="mt-5 space-y-2 border-t border-slate-200/80 dark:border-slate-800 pt-4 text-sm text-slate-600 dark:text-slate-400">
                      {edu.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
