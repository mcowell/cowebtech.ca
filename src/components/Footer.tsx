import { profile } from '../content/profile';

export function Footer() {
  return (
    <footer className="border-t border-(--color-border) px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-xs text-(--color-muted) sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.company}</p>
        <p>Ottawa, Canada</p>
      </div>
    </footer>
  );
}
