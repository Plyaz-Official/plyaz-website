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

export const DIST = {
  magnet: 6, // px max pull on magnetic CTAs
  pointer: 10, // px max pointer depth in the hero
} as const;

/** Scroll smoothing for scrubbed tweens. Softens without hijacking native scroll. */
export const SCRUB = 0.6;


export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px)",
  fine: "(hover: hover) and (pointer: fine)",
} as const;
