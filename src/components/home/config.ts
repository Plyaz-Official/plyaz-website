/**
 * Every motion value on the site lives here. Values follow the PLYAZ design system:
 * exponential-out easing, three durations, 30px reveals. Never bounce, never spring,
 * never shrink on press.
 */
export const EASE = {
  expo: "expo.out", // cubic-bezier(0.19, 1, 0.22, 1)
  inOut: "power3.inOut",
  none: "none",
} as const;

export const DUR = {
  hover: 0.18,
  state: 0.32,
  reveal: 0.8,
  hero: 1.1,
} as const;

export const STAGGER = {
  lines: 0.08,
  words: 0.025,
  cards: 0.09,
  grid: 0.06,
} as const;

export const DIST = {
  reveal: 30, // px of Y travel on reveals
  parallax: 260, // px of travel for a data-speed of 0 across the viewport
  magnet: 6, // px max pull on magnetic CTAs
  pointer: 10, // px max pointer depth in the hero
} as const;

/** Scroll smoothing for scrubbed tweens. Softens without hijacking native scroll. */
export const SCRUB = 0.6;

/** Where a reveal fires: element top crosses 85% of the viewport. */
export const REVEAL_START = "top 85%";

export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px)",
  fine: "(hover: hover) and (pointer: fine)",
} as const;
