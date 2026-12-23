import { ArrowUp, Github, Mail, Phone } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-[#080B13]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
            {profile.name}
            <span className="text-sky-500">.</span>
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind &amp; Framer Motion.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 transition hover:border-sky-500 hover:text-sky-500"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 transition hover:border-sky-500 hover:text-sky-500"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={`tel:+91${profile.phone}`}
            aria-label="Phone"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 transition hover:border-sky-500 hover:text-sky-500"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            onClick={scrollTop}
            aria-label="Back to top"
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/25 text-sky-500 transition hover:bg-sky-500 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
