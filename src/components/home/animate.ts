import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MQ, EASE, SCRUB, DIST } from "./config";
export function animateHome() {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  const onMotion = (
    fn: (ctx: {
      motion: boolean;
      desktop: boolean;
      fine: boolean;
    }) => void | (() => void),
  ) =>
    mm.add(MQ, (ctx) =>
      fn(
        ctx.conditions as { motion: boolean; desktop: boolean; fine: boolean },
      ),
    );
  const $$ = (s: string) =>
    Array.from(document.querySelectorAll<HTMLElement>(s));
  onMotion(({ motion, fine }) => {
    if (!motion) return; // Reduced motion: final states only, which is what the HTML already shows.

    gsap.fromTo(
      ".plyaz-grid > i",
      { scaleY: 0 },
      { scaleY: 1, duration: 1.4, stagger: 0.07, ease: "expo.inOut" },
    );
    if (fine) {
      // data-magnetic: CTAs lean toward the cursor, 6px max. Fine pointers only.
      const cleanups: Array<() => void> = [];
      $$("[data-magnetic]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", {
          duration: 0.4,
          ease: "power3.out",
        });
        const yTo = gsap.quickTo(el, "y", {
          duration: 0.4,
          ease: "power3.out",
        });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo(((e.clientX - r.left) / r.width - 0.5) * 2 * DIST.magnet);
          yTo(((e.clientY - r.top) / r.height - 0.5) * 2 * DIST.magnet);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
      return () => cleanups.forEach((c) => c());
    }
  });

  {
    const hero = document.querySelector<HTMLElement>(".hero")!;
    onMotion(({ motion, desktop }) => {
      if (!motion) return;
      const frame = hero.querySelector(".hero-photo-frame");
      const image = hero.querySelector(".hero-athlete");
      const trigger = {trigger: hero, start: "top top", end: () => `+=${innerHeight * .34}`, scrub: SCRUB, invalidateOnRefresh: true};
      gsap.fromTo(image, {scale: 1}, {
        scale: desktop ? 1.035 : 1.02, x: desktop ? 14 : 0, ease: "none", scrollTrigger: trigger,
      });
      gsap.fromTo(frame, {clipPath: desktop ? "inset(1.5% 2%)" : "inset(1% 0)"}, {
        clipPath: "inset(0%)", ease: "none", scrollTrigger: trigger,
      });

    });
  }
  onMotion(({ motion, desktop }) => {
    if (!motion) return;
    const handoff = document.querySelector("[data-match-handoff]");
    if (!handoff) return;
    gsap.fromTo(handoff,
      {y: desktop ? 22 : 10, clipPath: desktop ? "inset(0 5% 0 0)" : "inset(0 0 3% 0)"},
      {y: 0, clipPath: "inset(0)", ease: "none",
        scrollTrigger: {trigger: handoff, start: "top 98%", end: "top 67%", scrub: SCRUB}},
    );
  });
  {
    const stage = document.querySelector<HTMLElement>("[data-flood-stage]")!;
    const frame = stage.querySelector<HTMLElement>("[data-flood-frame]")!;
    const img = stage.querySelector<HTMLElement>("[data-flood-img]")!;
    const after = stage.querySelector<HTMLElement>("[data-flood-after]")!;

    onMotion(({ motion, desktop }) => {
      if (!motion) return;

      if (!desktop) {
        gsap.fromTo(
          frame,
          { clipPath: "inset(8% 8% 8% 8%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: EASE.none,
            scrollTrigger: {
              trigger: stage,
              start: "top 90%",
              end: "top 20%",
              scrub: SCRUB,
            },
          },
        );
        gsap.from(after.children, {
          y: 30,
          autoAlpha: 0,
          stagger: 0.08,
          scrollTrigger: { trigger: after, start: "top 90%", once: true },
        });
        return;
      }

      /* ── Pinned curtain: the framed photo expands to full bleed, filling the outlined type ── */
      gsap.set(after.children, { y: 30, autoAlpha: 0 });
      gsap
        .timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${window.innerHeight * .68}`,
            pin: true,
            pinSpacer: stage.parentElement!,
            scrub: SCRUB,
            anticipatePin: 1,
          },
        })
        .fromTo(
          frame,
          { clipPath: "inset(16% 22% 16% 46% round 0px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: EASE.inOut,
            duration: 1,
          },
          0,
        )
        .fromTo(
          img,
          { scale: 1.25 },
          { scale: 1, ease: EASE.inOut, duration: 1 },
          0,
        )
        .to(
          after.children,
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.08,
            duration: 0.35,
            ease: EASE.expo,
          },
          0.8,
        )
        .to({}, { duration: 0.25 });
    });
  }
  // The drum switches from static scenes to its scroll layout after hydration.
  const story = document.querySelector(".saturday-story");
  const observer = new ResizeObserver(() => ScrollTrigger.refresh());
  if (story) observer.observe(story);
  return () => {
    observer.disconnect();
    mm.revert();
  };
}
