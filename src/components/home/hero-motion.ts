import { gsap } from "gsap";

/** Move separate hero layers as the page leaves; the next section owns its own scroll. */
export function animateHero(hero: HTMLElement, phone: boolean) {
  const athlete = hero.querySelector<HTMLElement>(".hero-athlete");
  const atmosphere = hero.querySelector<HTMLElement>(".hero-atmosphere");
  const title = hero.querySelector<HTMLElement>(".hero-title");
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
    yPercent: phone ? -5 : -10,
    xPercent: phone ? -1 : -3,
    scale: phone ? 1.04 : 1.08,
    ease: "none",
  });
  if (atmosphere) {
    sequence.to(atmosphere, { yPercent: phone ? -2 : -5, xPercent: phone ? 0 : -2, ease: "none" }, 0);
  }
  if (title && !phone) {
    sequence.to(title, { yPercent: -5, ease: "none" }, 0);
  }

  return () => sequence.kill();
}
