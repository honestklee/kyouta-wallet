import React from 'react';

interface KitsuneMaskIconProps {
  className?: string;
}

/**
 * Ikon geometris topeng Kitsune (rubah Jepang) dengan aksen vermilion.
 */
export function KitsuneMaskIcon({ className = 'w-6 h-6' }: KitsuneMaskIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left & Right Fox Ears */}
      <path
        d="M12 30L14 8L28 21L12 30Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M52 30L50 8L36 21L52 30Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Inner Ear Accent */}
      <path d="M16 24L17 13L24 20L16 24Z" fill="#D94E28" />
      <path d="M48 24L47 13L40 20L48 24Z" fill="#D94E28" />

      {/* Fox Face Contour */}
      <path
        d="M12 30C12 24 18 20 32 20C46 20 52 24 52 30C52 40 42 50 32 56C22 50 12 40 12 30Z"
        fill="var(--card)"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Forehead Kitsune Mark (Kitsune-bi / Flame crest) */}
      <path
        d="M32 24C34 27 35 29.5 32 33C29 29.5 30 27 32 24Z"
        fill="#D94E28"
      />

      {/* Stylized Fox Eyes */}
      <path
        d="M19 34L26 36.5L20.5 38.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M45 34L38 36.5L43.5 38.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cheek Whisker Markings */}
      <path d="M16 41L21 42" stroke="#D94E28" strokeWidth="2" strokeLinecap="round" />
      <path d="M48 41L43 42" stroke="#D94E28" strokeWidth="2" strokeLinecap="round" />

      {/* Nose */}
      <circle cx="32" cy="48" r="2.2" fill="currentColor" />
    </svg>
  );
}

/**
 * Pola latar belakang Seigaiha (gelombang tradisional Jepang) yang sangat halus.
 */
export function SeigaihaPattern({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="seigaiha"
          width="48"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="0.7" />
          <circle cx="24" cy="24" r="13" fill="none" stroke="currentColor" strokeWidth="0.7" />
          <circle cx="24" cy="24" r="6" fill="none" stroke="currentColor" strokeWidth="0.7" />
          <circle cx="0" cy="12" r="20" fill="none" stroke="currentColor" strokeWidth="0.7" />
          <circle cx="0" cy="12" r="13" fill="none" stroke="currentColor" strokeWidth="0.7" />
          <circle cx="48" cy="12" r="20" fill="none" stroke="currentColor" strokeWidth="0.7" />
          <circle cx="48" cy="12" r="13" fill="none" stroke="currentColor" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#seigaiha)" />
    </svg>
  );
}
