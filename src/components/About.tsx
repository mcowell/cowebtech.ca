import { motion } from 'framer-motion';
import { profile } from '../content/profile';

export function About() {
  return (
    <section id="about" className="border-t border-(--color-border) px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-sm font-semibold uppercase tracking-widest text-(--color-accent)"
        >
          About
        </motion.h2>

        <div className="space-y-6">
          {profile.about.map((paragraph, i) => (
            <motion.p
              key={paragraph.slice(0, 20)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="text-base leading-relaxed text-(--color-muted)"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
