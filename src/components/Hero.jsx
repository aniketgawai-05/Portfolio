import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Code2,
  Database,
  Cloud,
} from 'lucide-react';
import { profile } from '../data/portfolio';
import { EASE_SMOOTH } from './MotionPrimitives';

const FLOATING_BADGES = [
  {
    icon: Code2,
    label: 'Java · Spring Boot',
    className: '-left-4 sm:-left-10 top-10',
    delay: 0,
  },
  {
    icon: Database,
    label: 'MongoDB · SQL · Redis',
    className: '-right-3 sm:-right-8 bottom-16',
    delay: 1.5,
  },
  {
    icon: Cloud,
    label: 'AWS · Docker · Git',
    className: 'left-4 sm:-left-6 -bottom-4',
    delay: 0.8,
  },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      {/* Subtle animated ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-70 dark:opacity-50" />
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-sky-500/15 blur-3xl animate-pulse" />
      <div
        className="pointer-events-none absolute bottom-0 -right-24 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl animate-pulse"
        style={{ animationDelay: '1.5s' }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50 dark:from-[#0B0F19] to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left copy */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_SMOOTH }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_SMOOTH }}
            className="mt-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m{' '}
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          {/* Rotating role line */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE_SMOOTH }}
            className="mt-4 flex h-9 items-center justify-center lg:justify-start gap-2 text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-300"
          >
            <Sparkles className="h-4 w-4 text-sky-500 shrink-0" />
            <div className="relative h-7 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.roles[roleIndex]}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                  className="inline-block font-display text-sky-600 dark:text-sky-400"
                >
                  {profile.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE_SMOOTH }}
            className="mt-5 max-w-xl mx-auto lg:mx-0 text-base leading-relaxed text-slate-600 dark:text-slate-400"
          >
            {profile.headline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: EASE_SMOOTH }}
            className="mt-4 flex items-center justify-center lg:justify-start gap-2 text-sm text-slate-500 dark:text-slate-400"
          >
            <MapPin className="h-4 w-4 text-sky-500" />
            {profile.location}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36, ease: EASE_SMOOTH }}
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:shadow-sky-500/40 hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition hover:border-sky-500/60 hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4 text-sky-500" />
              Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-slate-700 dark:text-slate-300 transition hover:text-sky-500"
            >
              Let&apos;s Talk
            </a>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-8 flex items-center justify-center lg:justify-start gap-3"
          >
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 transition hover:border-sky-500/50 hover:text-sky-500 hover:-translate-y-0.5"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 transition hover:border-sky-500/50 hover:text-sky-500 hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={`tel:+91${profile.phone}`}
              aria-label="Phone"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 transition hover:border-sky-500/50 hover:text-sky-500 hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4" />
            </a>
            <span className="ml-1 hidden sm:inline text-xs font-mono text-slate-500">
              {profile.email}
            </span>
          </motion.div>
        </div>

        {/* Right portrait with subtle animated frame & floating tech pills */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: EASE_SMOOTH }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative">
            {/* Soft outer glow */}
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-sky-500/30 via-blue-600/10 to-indigo-500/30 blur-2xl" />

            {/* Portrait frame */}
            <div className="relative h-72 w-72 sm:h-80 sm:w-80 overflow-hidden rounded-[2rem] border border-slate-200/80 dark:border-slate-700/70 bg-slate-200 dark:bg-slate-800 shadow-2xl">
              <img
                src={profile.photo}
                alt={profile.name}
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/60 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                <span className="font-medium">VIT Bhopal · CSE</span>
                <span className="font-mono text-sky-300">8.52 CGPA</span>
              </div>
            </div>

            {/* Subtle floating badges */}
            {FLOATING_BADGES.map(({ icon: Icon, label, className, delay }) => (
              <motion.div
                key={label}
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay,
                }}
                className={`hidden sm:flex absolute ${className} items-center gap-2 rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-white/90 dark:bg-[#111827]/90 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 shadow-lg backdrop-blur-md`}
              >
                <Icon className="h-3.5 w-3.5 text-sky-500" />
                {label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
