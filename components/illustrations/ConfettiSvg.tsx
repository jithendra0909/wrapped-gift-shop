export function ConfettiSvg({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="40" cy="40" r="8" fill="currentColor" opacity="0.6" />
      <rect x="150" y="30" width="12" height="12" transform="rotate(45 150 30)" fill="currentColor" opacity="0.8" />
      <path d="M40 150 L50 160 L60 145" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <circle cx="160" cy="150" r="10" fill="currentColor" opacity="0.5" />
      <path d="M90 80 Q100 60 110 80 T130 80" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
