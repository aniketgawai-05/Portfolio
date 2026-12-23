import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  Github,
  MapPin,
  Copy,
  Check,
  Send,
  ExternalLink,
} from 'lucide-react';
import { profile } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copiedKey, setCopiedKey] = useState(null);
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const buildMessageBody = () =>
    `Hi Aniket,\n\n${form.message}\n\nBest regards,\n${form.name}${
      form.email ? `\n(${form.email})` : ''
    }`;

  const handleGmailSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name || 'Visitor'}`
    );
    const body = encodeURIComponent(buildMessageBody());
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profile.email
    )}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 5000);
  };

  const mailtoFallback = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name || 'Visitor'}`
    );
    const body = encodeURIComponent(buildMessageBody());
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let&apos;s build something great together"
          subtitle="Open to software engineering internships, collaborations, and exciting full-stack opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct contact cards */}
          <div className="lg:col-span-5 space-y-4">
            <Reveal>
              <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-3 transition hover:border-sky-500/40">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 border border-sky-500/20">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email (Gmail)
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="block truncate text-sm font-semibold text-slate-900 dark:text-white hover:text-sky-500"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy('email', profile.email)}
                  aria-label="Copy email"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition hover:border-sky-500 hover:text-sky-500"
                >
                  {copiedKey === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-3 transition hover:border-sky-500/40">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Phone
                    </p>
                    <a
                      href={`tel:+91${profile.phone}`}
                      className="block text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-500"
                    >
                      +91 {profile.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy('phone', `+91${profile.phone}`)}
                  aria-label="Copy phone number"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition hover:border-emerald-500 hover:text-emerald-500"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="glass-card rounded-2xl p-5 flex items-center justify-between gap-3 transition hover:border-sky-500/40"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-500/10 text-slate-700 dark:text-slate-200 border border-slate-400/20">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      GitHub
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      github.com/aniketgawai-05
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="glass-card rounded-2xl p-5 flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {profile.location}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Gmail contact form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <form
              onSubmit={handleGmailSubmit}
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Send a message via Gmail
                </h3>
                <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-600 dark:text-sky-400">
                  Direct Compose
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Sharma"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@gmail.com"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship opportunity / Project collaboration"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Hi Aniket, I saw your portfolio and would love to connect..."
                  className="w-full resize-none rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:shadow-sky-500/40 hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" />
                  Send via Gmail
                </button>
                <button
                  type="button"
                  onClick={mailtoFallback}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-700 px-5 py-3 text-xs font-semibold text-slate-700 dark:text-slate-300 transition hover:border-sky-500 hover:text-sky-500"
                >
                  Use Default Mail App
                </button>
              </div>

              <AnimatePresence>
                {sentNotice && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                  >
                    Gmail compose window opened with your message pre-filled to {profile.email}.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
