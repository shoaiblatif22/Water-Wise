export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="9" className="fill-sky-600" />
      <path
        d="M5 12.5c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"
        fill="none"
        className="stroke-white"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      <path
        d="M5 19.5c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"
        fill="none"
        className="stroke-cyan-200"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
    </svg>
  );
}
