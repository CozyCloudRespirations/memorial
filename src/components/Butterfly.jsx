export default function Butterfly({ className = '' }) {
  return (
    <svg
      viewBox="0 0 100 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="50" y1="28" x2="50" y2="56" />
      <path d="M48 28 Q43 22 39 19" />
      <path d="M52 28 Q57 22 61 19" />
      <path d="M50 32 C 30 18, 12 24, 10 38 C 12 50, 30 50, 46 44 C 49 42, 50 38, 50 36 Z" />
      <path d="M50 32 C 70 18, 88 24, 90 38 C 88 50, 70 50, 54 44 C 51 42, 50 38, 50 36 Z" />
      <path d="M50 44 C 36 50, 24 58, 22 70 C 32 72, 44 64, 50 56 Z" />
      <path d="M50 44 C 64 50, 76 58, 78 70 C 68 72, 56 64, 50 56 Z" />
    </svg>
  )
}
