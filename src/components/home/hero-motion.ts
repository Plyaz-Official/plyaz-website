import { gsap } from "gsap";

/** Give the footballer a restrained depth shift as the hero leaves the viewport. */
export function animateHero(hero: HTMLElement, phone: boolean) {
  const athlete = hero.querySelector<HTMLElement>(".hero-athlete");
  const atmosphere = hero.querySelector<HTMLElement>(".hero-atmosphere");
  if (!athlete) return;

  const sequence = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: phone ? 0.18 : 0.35,
      invalidateOnRefresh: true,
    },
  });

  sequence.to(athlete, {
    yPercent: phone ? -2 : -5,
    scale: phone ? 1.015 : 1.03,
    ease: "none",
  });
  if (atmosphere && !phone) {
    sequence.to(atmosphere, { yPercent: -2, ease: "none" }, 0);
  }

  return () => sequence.kill();
}
