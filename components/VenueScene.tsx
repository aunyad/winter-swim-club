import type { ReactNode } from "react";
import type { VenueType } from "@/lib/types";

const ripples = (
  <g fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="3" opacity="0.6">
    <path d="M70 290h90M110 312h50M400 282h110M450 304h60M250 334h90" />
  </g>
);

const hills = (
  <>
    <path d="M0 200c70-50 130-66 200-40s110 24 180-10 150-40 260 20v70H0z" fill="#A9C9CB" />
    <path d="M0 222c90-30 170-24 250-8s200 12 390-18v50H0z" fill="#7FAAAE" />
  </>
);

const SCENES: Record<VenueType, ReactNode> = {
  Lido: (
    <>
      <path d="M0 150h640v70H0z" fill="#E9EFED" />
      <path d="M0 150h640v8H0z" fill="#A9C9CB" />
      <g fill="#346668">
        <path d="M60 172h44v48H60zM124 172h44v48h-44zM188 172h44v48h-44z" />
      </g>
      <path d="M0 220h640v20H0z" fill="#D6DBDA" />
      <path d="M0 240h640v120H0z" fill="url(#scene-water)" />
      <g stroke="#FFFFFF" strokeWidth="4" strokeDasharray="16 10" opacity="0.7">
        <path d="M0 268h640M0 302h640M0 340h640" />
      </g>
      <path
        d="M500 290v-72a12 12 0 0 1 24 0M548 290v-72a12 12 0 0 1 24 0M500 250h48M500 272h48"
        fill="none"
        stroke="#005159"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </>
  ),
  Lake: (
    <>
      {hills}
      <path d="M0 236h640v124H0z" fill="url(#scene-water)" />
      <g fill="#346668">
        <path d="M44 240l26-84 26 84zM88 240l20-64 20 64zM8 240l18-58 18 58zM560 240l24-76 24 76zM602 240l19-60 19 60z" />
      </g>
      {ripples}
      <path d="M300 360l22-96h36l22 96z" fill="#994B0E" />
      <path
        d="M317 284h46M312 308h56M306 334h68"
        stroke="#783600"
        strokeWidth="3"
        opacity="0.6"
      />
    </>
  ),
  River: (
    <>
      {hills}
      <path d="M0 232h640v128H0z" fill="#9DBFA9" />
      <path
        d="M350 232c-60 18 70 34 10 56s-170 34-200 72h330c-10-30 70-50 60-78s-130-28-160-50z"
        fill="url(#scene-water)"
      />
      <path
        d="M330 318h90M300 340h60M430 292h60"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.6"
      />
      <g fill="#346668">
        <circle cx="90" cy="206" r="34" />
        <circle cx="142" cy="216" r="24" />
        <circle cx="578" cy="212" r="28" />
        <path d="M86 230h8v34h-8zM139 232h6v26h-6zM575 232h6v28h-6z" />
      </g>
    </>
  ),
  Sea: (
    <>
      <path d="M0 196h640v164H0z" fill="url(#scene-water)" />
      <g fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="3" opacity="0.6">
        <path d="M40 222h110M220 214h80M390 236h130M110 250h90M560 216h50" />
      </g>
      <path
        d="M0 300c80-22 130 10 210-4s120-26 210-8 130 6 220-10v82H0z"
        fill="#FFFFFF"
        opacity="0.7"
      />
      <path d="M0 312c80-22 130 10 210-4s120-26 210-8 130 6 220-10v70H0z" fill="#F1DDC9" />
      <g>
        <path d="M430 264l24-22 24 22v56h-48z" fill="#005159" />
        <path d="M490 264l24-22 24 22v56h-48z" fill="#994B0E" />
        <path d="M550 264l24-22 24 22v56h-48z" fill="#346668" />
        <path d="M446 282h16v38h-16zM506 282h16v38h-16zM566 282h16v38h-16z" fill="#F5FAF9" />
      </g>
    </>
  ),
};

/** A drawn scene for each kind of water, as we have no venue photos. Decorative only. */
export default function VenueScene({ type }: { type: VenueType }) {
  return (
    <svg
      className="venue-scene"
      viewBox="0 0 640 360"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="scene-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CFE7EA" />
          <stop offset="0.6" stopColor="#F6DCCB" />
        </linearGradient>
        <linearGradient id="scene-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FBFC4" />
          <stop offset="1" stopColor="#4F8F96" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#scene-sky)" />
      <circle cx="450" cy="112" r="34" fill="#FBE7D2" />
      {SCENES[type]}
      <rect className="scene-dim" width="640" height="360" />
    </svg>
  );
}
