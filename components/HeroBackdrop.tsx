/**
 * A quiet winter lake at dawn, drawn rather than photographed. It sits behind
 * a pale wash in the hero, so it only needs to set the mood.
 */
export default function HeroBackdrop() {
  return (
    <svg
      className="hero__backdrop"
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CFE7EA" />
          <stop offset="0.7" stopColor="#F6DCCB" />
        </linearGradient>
        <linearGradient id="hero-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FBFC4" />
          <stop offset="1" stopColor="#4F8F96" />
        </linearGradient>
      </defs>
      <rect width="1440" height="420" fill="url(#hero-sky)" />
      <circle cx="1040" cy="236" r="58" fill="#FBE7D2" />
      <path
        d="M0 262c120-58 220-92 330-70s170 46 270 30 200-84 330-76 190 64 300 64 160-30 210-40v100H0z"
        fill="#A9C9CB"
      />
      <path
        d="M0 284c140-30 250-50 380-34s200 34 330 26 230-40 360-36 260 30 370 38v52H0z"
        fill="#7FAAAE"
      />
      <rect y="306" width="1440" height="114" fill="url(#hero-water)" />
      <g fill="none" stroke="#FFFFFF" strokeLinecap="round" opacity="0.6" strokeWidth="3">
        <path d="M960 330h160M1000 350h90M1020 368h50" />
        <path d="M180 342h120M520 372h80M1260 344h70" />
      </g>
      <rect className="scene-dim" width="1440" height="420" />
    </svg>
  );
}
