import { motion } from 'framer-motion';
import { skillGroups } from '../content/skills';

export function Skills() {
  return (
    <section id="skills" className="border-t border-(--color-border) px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-sm font-semibold uppercase tracking-widest text-(--color-accent)">
          Skills
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-6"
            >
              <h3 className="mb-4 text-sm font-medium text-(--color-text)">{group.category}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-(--color-border) px-3 py-1 text-xs text-(--color-muted)"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
