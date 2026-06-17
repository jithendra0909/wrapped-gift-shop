export function GiftBoxSvg({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="20" y="40" width="60" height="50" rx="4" stroke="currentColor" strokeWidth="4" />
      <rect x="15" y="30" width="70" height="10" rx="2" stroke="currentColor" strokeWidth="4" />
      <path d="M50 30V90" stroke="currentColor" strokeWidth="4" />
      <path d="M50 30C40 15 25 25 35 35C40 40 50 30 50 30Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M50 30C60 15 75 25 65 35C60 40 50 30 50 30Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
