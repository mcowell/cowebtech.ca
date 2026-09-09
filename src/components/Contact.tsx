import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../content/profile';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: bots fill hidden fields, humans never see this one.
    if (data.get('company')) {
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      // Forwarded by the Twitcher API (github.com/mcowell/twitcher) rather than a
      // dedicated service for this site — see server-side rate limiting/honeypot there.
      const apiUrl = import.meta.env.VITE_CONTACT_API_URL ?? 'https://api.cowell.ca/contact';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="border-t border-(--color-border) px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-sm font-semibold uppercase tracking-widest text-(--color-accent)"
        >
          Contact
        </motion.h2>

        <p className="mb-8 text-(--color-muted)">
          Have a project in mind, or just want to talk shop? Reach out at{' '}
          <a href={`mailto:${profile.email}`} className="text-(--color-text) underline underline-offset-4">
            {profile.email}
          </a>{' '}
          or use the form below.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm text-(--color-muted)">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full rounded-lg border border-(--color-border) bg-(--color-surface) px-4 py-2.5 text-(--color-text) outline-none focus:border-(--color-accent)"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm text-(--color-muted)">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded-lg border border-(--color-border) bg-(--color-surface) px-4 py-2.5 text-(--color-text) outline-none focus:border-(--color-accent)"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm text-(--color-muted)">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="w-full rounded-lg border border-(--color-border) bg-(--color-surface) px-4 py-2.5 text-(--color-text) outline-none focus:border-(--color-accent)"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="rounded-full bg-(--color-accent) px-6 py-3 text-sm font-medium text-(--color-bg) transition-transform hover:scale-105 disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>

          {status === 'sent' && (
            <p className="text-sm text-(--color-accent)">Thanks — I&apos;ll get back to you soon.</p>
          )}
          {status === 'error' && (
            <p className="text-sm text-red-400">
              Something went wrong. Please email {profile.email} directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
