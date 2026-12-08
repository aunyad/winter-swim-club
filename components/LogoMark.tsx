/** Winter Swim Club mark: a swimmer in the waves under a low winter sun. Keep in step with app/icon.svg. */
export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="23" fill="#0891B2" />
      <circle cx="33" cy="14" r="5.5" fill="#FBBF24" />
      <circle cx="15" cy="25.5" r="3.4" fill="#FFFFFF" />
      <g fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 28C22 19 29 19 32 28" strokeWidth="3" />
        <path d="M4 32c3-2.5 6.5-2.5 10 0s7 2.5 10 0 7-2.5 10 0 7 2.5 10 0" strokeWidth="2.6" />
        <path d="M8 39c2.7-2.2 5.3-2.2 8 0s5.3 2.2 8 0 5.3-2.2 8 0 5.3 2.2 8 0" strokeWidth="2.2" opacity="0.65" />
      </g>
    </svg>
  );
}
