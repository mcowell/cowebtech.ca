import { motion } from 'framer-motion';
import { featuredProject, projects } from '../content/projects';

export function SelectedWork() {
  return (
    <section id="work" className="border-t border-(--color-border) px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-sm font-semibold uppercase tracking-widest text-(--color-accent)">
          Selected Work
        </h2>

        <motion.a
          href={featuredProject.href}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-10 block rounded-2xl border border-(--color-border) bg-(--color-surface) p-8 transition-colors hover:border-(--color-accent) md:p-10"
        >
          <span className="mb-3 inline-block rounded-full bg-(--color-accent)/15 px-3 py-1 text-xs font-medium text-(--color-accent)">
            Flagship Project
          </span>
          <h3 className="text-2xl font-semibold text-(--color-text)">{featuredProject.name}</h3>
          <p className="mt-1 text-sm text-(--color-muted)">
            {featuredProject.role} · {featuredProject.period}
          </p>
          <p className="mt-4 max-w-3xl text-(--color-muted)">{featuredProject.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {featuredProject.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-(--color-border) px-3 py-1 text-xs text-(--color-muted)"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.a>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-6"
            >
              <h3 className="text-lg font-semibold text-(--color-text)">{project.name}</h3>
              <p className="mt-1 text-sm text-(--color-muted)">
                {project.role} · {project.period}
              </p>
              <p className="mt-3 text-sm text-(--color-muted)">{project.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-(--color-border) px-2.5 py-0.5 text-xs text-(--color-muted)"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
