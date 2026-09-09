import { motion } from 'framer-motion';
import { profile } from '../content/profile';

export function Services() {
  return (
    <section id="services" className="border-t border-(--color-border) px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-sm font-semibold uppercase tracking-widest text-(--color-accent)">
          Services
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {profile.services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-6"
            >
              <h3 className="text-lg font-semibold text-(--color-text)">{service.title}</h3>
              <p className="mt-2 text-sm text-(--color-muted)">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
