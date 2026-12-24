// The W from public/logo.png, redrawn as strokes so it follows the text color.
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="80 88 152 128" className={className} fill="none" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M96 115l32 86 24-50 25 50 34-86" stroke="currentColor" />
      <path d="M188 104h27v28" stroke="#ff7a45" />
    </svg>
  );
}
