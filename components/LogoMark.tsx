/** Winter Swim Club mark: two waves in a deep teal disc. Keep in step with app/icon.svg. */
export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="24" fill="#005159" />
      <g fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round">
        <path d="M11 20.5c3.3 0 4.2-2.2 6.7-2.2s3.4 2.2 6.3 2.2 4.2-2.2 6.7-2.2 3.4 2.2 6.3 2.2" />
        <path d="M11 29.5c3.3 0 4.2-2.2 6.7-2.2s3.4 2.2 6.3 2.2 4.2-2.2 6.7-2.2 3.4 2.2 6.3 2.2" />
      </g>
    </svg>
  );
}
