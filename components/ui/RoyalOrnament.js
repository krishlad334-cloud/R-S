"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Royal Indian ornamental horizontal divider with lotus & diamond filigree.
 */
export function RoyalDivider({ light = false, className = "" }) {
  const strokeColor = light ? "#F6E4AD" : "#B68923";

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span
        className={`h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent ${
          light ? "to-champagne-light/80" : "to-champagne-deep/70"
        }`}
      />
      <svg
        width="44"
        height="20"
        viewBox="0 0 44 20"
        fill="none"
        className="shrink-0"
      >
        <path
          d="M22 2 C25 7, 29 10, 22 18 C15 10, 19 7, 22 2 Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          fill={light ? "rgba(246,228,173,0.22)" : "rgba(212,175,55,0.18)"}
        />
        <path
          d="M12 10 C15 7, 17 8, 18 10 C17 12, 15 13, 12 10 Z"
          stroke={strokeColor}
          strokeWidth="1.1"
        />
        <path
          d="M32 10 C29 7, 27 8, 26 10 C27 12, 29 13, 32 10 Z"
          stroke={strokeColor}
          strokeWidth="1.1"
        />
        <circle cx="5" cy="10" r="1.5" fill={strokeColor} />
        <circle cx="39" cy="10" r="1.5" fill={strokeColor} />
      </svg>
      <span
        className={`h-[1px] w-14 sm:w-24 bg-gradient-to-l from-transparent ${
          light ? "to-champagne-light/80" : "to-champagne-deep/70"
        }`}
      />
    </div>
  );
}

/**
 * Corner floral & paisley ornamental flourishes for luxury invitation frames.
 */
export function OrnamentalCorners({ light = false }) {
  const color = light ? "#F6E4AD" : "#B68923";
  const corners = [
    "top-2.5 left-2.5",
    "top-2.5 right-2.5 -scale-x-100",
    "bottom-2.5 left-2.5 -scale-y-100",
    "bottom-2.5 right-2.5 -scale-x-100 -scale-y-100",
  ];

  return (
    <>
      {corners.map((pos, idx) => (
        <svg
          key={idx}
          aria-hidden="true"
          width="38"
          height="38"
          viewBox="0 0 38 38"
          fill="none"
          className={`pointer-events-none absolute opacity-80 ${pos}`}
        >
          <path
            d="M3 33 V13 C3 7.5 7.5 3 13 3 H33"
            stroke={color}
            strokeWidth="1.4"
          />
          <path
            d="M8 25 V14 C8 10.5 10.5 8 14 8 H25"
            stroke={color}
            strokeWidth="0.9"
            strokeDasharray="2 2"
          />
          <circle cx="11" cy="11" r="2.2" fill={color} />
          <path
            d="M17 6 C19 9 19 11 16 12"
            stroke={color}
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M6 17 C9 19 11 19 12 16"
            stroke={color}
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </>
  );
}

/**
 * Interactive gold-bordered pill badge with animated shine.
 */
export function RoyalBadge({ children, light = false, className = "" }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.span
      whileHover={prefersReduced ? undefined : { scale: 1.03 }}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] ${
        light
          ? "border-champagne-gold/45 bg-royal-maroon-dark/55 text-champagne-light backdrop-blur-sm"
          : "border-champagne-gold/55 bg-warm-beige/70 text-royal-maroon"
      } ${className}`}
    >
      {children}
    </motion.span>
  );
}

/**
 * Renders couple heading inside gold-gradient-text safely across iOS WebKit
 * by preserving explicit fill color for the heart glyph.
 */
export function GoldCoupleHeading({ text }) {
  const parts = text.split("❤️");
  if (parts.length === 1) return <>{text}</>;

  return (
    <>
      {parts.map((part, idx) => (
        <span key={idx}>
          {part}
          {idx < parts.length - 1 && (
            <span
              style={{ WebkitTextFillColor: "#E11D48", color: "#E11D48" }}
              className="mx-1 inline-block"
            >
              ❤️
            </span>
          )}
        </span>
      ))}
    </>
  );
}
