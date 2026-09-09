import { motion } from 'framer-motion';
import { profile } from '../content/profile';
import { ToptalBadge } from './ToptalBadge';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-24 pb-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            'radial-gradient(600px circle at 20% 20%, color-mix(in srgb, var(--color-accent) 15%, transparent), transparent 60%), radial-gradient(500px circle at 80% 60%, color-mix(in srgb, var(--color-accent-2) 12%, transparent), transparent 60%)',
        }}
      />

      <div className="mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-(--color-border) bg-(--color-surface) px-4 py-1.5 text-xs text-(--color-muted)"
        >
          {profile.company} · {profile.location} · {profile.clearance} Cleared
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl font-semibold tracking-tight text-(--color-text) sm:text-5xl md:text-6xl"
        >
          {profile.tagline}
        </motion.h1>

        <div className="mx-auto mt-6 flex max-w-3xl flex-col items-center gap-5 sm:flex-row sm:items-center sm:text-left">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="m-0 max-w-2xl text-lg text-(--color-muted)"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="shrink-0"
          >
            <ToptalBadge />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="rounded-full bg-(--color-accent) px-6 py-3 text-sm font-medium text-(--color-bg) transition-transform hover:scale-105"
          >
            Start a conversation
          </a>
          <a
            href="#work"
            className="rounded-full border border-(--color-border) px-6 py-3 text-sm font-medium text-(--color-text) transition-colors hover:border-(--color-accent)"
          >
            See the work
          </a>
        </motion.div>
      </div>
    </section>
  );
}
