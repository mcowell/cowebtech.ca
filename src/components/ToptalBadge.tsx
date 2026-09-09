export function ToptalBadge() {
  return (
    <a
      href="https://www.toptal.com/developers/resume/matthew-cowell#2jzxle"
      target="_blank"
      rel="noreferrer"
      aria-label="Matthew Cowell on Toptal — Top 3% Talent"
      className="group relative block w-40 bg-[#25a9ef] p-1 text-center transition-transform hover:scale-[1.03]"
      style={{ clipPath: 'polygon(50% 0, 100% 16%, 100% 84%, 50% 100%, 0 84%, 0 16%)' }}
    >
      <span
        className="block px-3 py-3.5"
        style={{
          clipPath: 'polygon(50% 0, 100% 16%, 100% 84%, 50% 100%, 0 84%, 0 16%)',
          background: 'linear-gradient(153deg, #0667ff 18%, #204ecf 40%, #0f256e 80%)',
        }}
      >
        <span className="block text-[10px] font-semibold tracking-[0.16em] text-white">TOP 3% TALENT</span>
        <span className="mx-auto my-2 block h-px w-20 bg-[#25a9ef]" />
        <span className="block text-[10px] text-white/80">Vetted by</span>
        <span className="mt-0.5 block text-base font-semibold tracking-tight text-white">toptal</span>
        <span className="mt-2 inline-block rounded-md bg-[#296bff] px-3 py-1 text-[11px] font-medium text-white underline decoration-white/60 underline-offset-2">
          Hire me
        </span>
      </span>
    </a>
  );
}
