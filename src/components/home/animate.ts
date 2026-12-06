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
    const q = <T extends Element = HTMLElement>(s: string) =>
      Array.from(hero.querySelectorAll<T>(s));

    let entered = false;

    onMotion(({ motion, desktop, fine }) => {
      const reveal = () =>
        document.documentElement.classList.remove("js-motion");
      if (!motion) {
        reveal();
        return;
      }

      /* ── Master entrance timeline (runs once per page view) ── */
      if (!entered) {
        entered = true;

        const lines = q("[data-hero-line]");
        const accent = hero.querySelector("[data-hero-accent]");
        const cutout = hero.querySelector("[data-hero-cutout]");
        const ghost = hero.querySelector(".hero-ghost");
        const fades = q("[data-hero-fade]");

        gsap.set(lines, { yPercent: 110 });
        gsap.set(accent, { clipPath: "inset(0% 100% 0% 0%)" });
        gsap.set(cutout, { y: 90, autoAlpha: 0 });
        gsap.set(ghost, { autoAlpha: 0, xPercent: 8 });
        gsap.set(fades, { y: DIST.reveal, autoAlpha: 0 });
        reveal();

        gsap
          .timeline({ defaults: { ease: EASE.expo } })
          .to(lines, { yPercent: 0, duration: 1.15, stagger: 0.09 }, 0.15)
          .to(cutout, { y: 0, autoAlpha: 1, duration: 1.5 }, 0.2)
          .to(ghost, { autoAlpha: 1, xPercent: 0, duration: 1.8 }, 0.3)
          .to(fades, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.07 }, 0.45)
          .to(
            accent,
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: EASE.inOut },
            0.65,
          );
      }

      // Separate the planted figure, striking shin and ball in the photograph's own coordinates.
      const kick = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top 8%",
          end: "bottom 30%",
          scrub: 0.3,
          invalidateOnRefresh: true,
        },
      });
      kick
        .to(
          "[data-kick-shin]",
          { svgOrigin: "298 359", rotation: -7, duration: 0.18 },
          0,
        )
        .to(
          "[data-kick-shin]",
          { rotation: 17, duration: 0.25, ease: "power2.out" },
          0.18,
        )
        .to("[data-kick-original-boot]", { opacity: 0, duration: 0.12 }, 0.12)
        .to("[data-kick-boot]", { opacity: 1, duration: 0.1 }, 0.13)
        .to(
          "[data-kick-ball]",
          {
            svgOrigin: "307 458",
            x: -160,
            y: -106,
            rotation: -150,
            duration: 0.43,
            ease: "none",
          },
          0.21,
        )
        .to(
          "[data-kick-ball]",
          { x: -335, y: -127, rotation: -310, duration: 0.44, ease: "none" },
          0.64,
        )
        .to("[data-kick-shin]", { rotation: 8, duration: 0.55 }, 0.45);

      if (!desktop) return;

      /* ── Scroll-out: each plane leaves at its own speed ── */
      const lines = q("[data-hero-line]");
      const st = {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: SCRUB,
      };
      gsap
        .timeline({ scrollTrigger: st, defaults: { ease: EASE.none } })
        .to(lines[0], { y: -170 }, 0)
        .to(lines[1], { y: -120 }, 0)
        .to(lines[2], { y: -70 }, 0)
        .to(
          ".hero-athlete-move",
          { yPercent: -12, scale: 1.06, transformOrigin: "50% 100%" },
          0,
        )
        .to(".hero-ghost-move", { xPercent: -22 }, 0)
        .to(".hero-foot", { y: -60, autoAlpha: 0 }, 0);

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
