import {
  Code2,
  Server,
  Layout,
  Database,
  Cloud,
  Wrench,
} from 'lucide-react';
import { skillGroups } from '../data/portfolio';
import { SectionHeading, StaggerGrid, StaggerItem } from './MotionPrimitives';

const ICON_MAP = {
  Languages: Code2,
  'Backend & APIs': Server,
  Frontend: Layout,
  Databases: Database,
  'Cloud & DevOps': Cloud,
  'Tools & Fundamentals': Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools &amp; technologies I work with"
          subtitle="Core languages, backend frameworks, databases, cloud tooling, and computer science fundamentals."
        />

        <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = ICON_MAP[group.category] || Code2;
            return (
              <StaggerItem key={group.category}>
                <div className="group glass-card relative h-full overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:border-sky-500/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/5">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-sky-500/0 blur-2xl transition-colors duration-300 group-hover:bg-sky-500/15" />

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 border border-sky-500/20 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {group.category}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
