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

  const hero = document.querySelector<HTMLElement>(".hero");
  if (hero) {
    mm.add({
      desktop: "(min-width: 960px)",
      phone: "(max-width: 959px)",
      motion: MQ.motion,
      shortLandscape: "(orientation: landscape) and (max-height: 500px)",
    }, ({ conditions }) => {
      if (!conditions?.motion || conditions.shortLandscape) return;
      const { desktop } = conditions;
      const pitch = hero.querySelector(".hero-pitch");
      const athlete = hero.querySelector(".hero-athlete");
      const post = hero.querySelector(".hero-example-face");
      const postLine = hero.querySelector(".hero-example-line");
      const reveal = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: hero,
          start: 0,
          end: () => `+=${innerHeight * (desktop ? .25 : .18)}`,
          scrub: 0.2,
          invalidateOnRefresh: true,
        },
      });

      if (desktop) {
        const inner = hero.querySelectorAll('[data-panel^="near-"]');
        const outer = hero.querySelectorAll('[data-panel^="far-"]');
        reveal
          .fromTo(inner, { "--strip-open": "0%" }, { "--strip-open": "100%", duration: .55 }, 0)
          .fromTo(outer, { "--strip-open": "0%" }, { "--strip-open": "100%", duration: .45 }, .55)
          .fromTo(pitch, { "--pitch-drift": "-24px" }, { "--pitch-drift": "0px", duration: 1 }, 0)
          .fromTo(athlete, { x: 0 }, { x: 8, duration: 1 }, 0)
          .fromTo(post, { rotateX: 6 }, { rotateX: 0, duration: .3 }, .7);
      } else {
        reveal.fromTo(hero.querySelector(".hero-pitch-mobile"), { "--mobile-inset": "30%" },
          { "--mobile-inset": "0%", duration: 1 }, 0);
      }

      reveal.fromTo(postLine, { scaleX: 0 }, { scaleX: 1, duration: .3 }, .7);
    });
  }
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
