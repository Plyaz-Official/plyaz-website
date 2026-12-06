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
    onMotion(({ motion, desktop, fine }) => {
      if (!motion) return;
      const frame = hero.querySelector(".hero-photo-frame");
      const image = hero.querySelector(".hero-athlete");
      gsap.fromTo(image, { scale: 1 }, {
        scale: desktop ? 1.09 : 1.045,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top 8%", end: "bottom 45%", scrub: SCRUB },
      });
      if (desktop) gsap.fromTo(frame, { clipPath: "inset(2% 3% 0% 3%)" }, {
        clipPath: "inset(0%)",
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top 8%", end: "bottom 45%", scrub: SCRUB },
      });

      /* ── Pointer depth: athlete and ghost drift in opposite directions ── */
      if (!fine) return;
      const ax = gsap.quickTo("[data-hero-athlete-depth]", "x", {
        duration: 0.9,
        ease: "power3.out",
      });
      const ay = gsap.quickTo("[data-hero-athlete-depth]", "y", {
        duration: 0.9,
        ease: "power3.out",
      });
      const gx = gsap.quickTo("[data-hero-ghost]", "x", {
        duration: 1.2,
        ease: "power3.out",
      });
      const gy = gsap.quickTo("[data-hero-ghost]", "y", {
        duration: 1.2,
        ease: "power3.out",
      });
      const move = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        ax(nx * DIST.pointer * 1.4);
        ay(ny * DIST.pointer);
        gx(nx * -DIST.pointer * 2.4);
        gy(ny * -DIST.pointer * 1.2);
      };
      hero.addEventListener("pointermove", move);
      return () => hero.removeEventListener("pointermove", move);
    });
  }
  {
    const section = document.querySelector<HTMLElement>(".notes")!;
    const track = section.querySelector<HTMLElement>("[data-notes-track]")!;
    const bar = section.querySelector<HTMLElement>("[data-notes-bar]")!;

    onMotion(({ motion, desktop }) => {
      if (!desktop || !motion) return;
      section.classList.add("notes--pinned");
      const distance = () => track.scrollWidth - window.innerWidth;

      /* ── Pinned horizontal filmstrip: vertical scroll drives the strip sideways ── */
      const strip = gsap.to(track, {
        x: () => -distance(),
        ease: EASE.none,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          // Keep the pinned node inside its React-owned parent across route changes.
          pinSpacer: section.parentElement!,
          scrub: SCRUB,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      gsap.to(bar, {
        scaleX: 1,
        ease: EASE.none,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: true,
        },
      });

      // Posters drift inside their frames against the strip's direction: depth inside motion
      section.querySelectorAll<HTMLElement>("[data-note]").forEach((note) => {
        const img = note.querySelector("[data-note-img]");
        gsap.set(img, { scale: 1.2 });
        gsap.fromTo(
          img,
          { xPercent: 7 },
          {
            xPercent: -7,
            ease: EASE.none,
            scrollTrigger: {
              trigger: note,
              containerAnimation: strip,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      });

      return () => section.classList.remove("notes--pinned");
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
            end: () => `+=${window.innerHeight * 1.2}`,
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
