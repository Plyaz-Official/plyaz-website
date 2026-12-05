import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MQ, EASE, SCRUB, DIST, REVEAL_START, DUR, STAGGER } from "./config";
export function animateHome() {
  gsap.registerPlugin(ScrollTrigger, SplitText);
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
  onMotion(({ motion, desktop, fine }) => {
    if (!motion) return; // Reduced motion: final states only, which is what the HTML already shows.

    gsap.fromTo(
      ".plyaz-grid > i",
      { scaleY: 0 },
      { scaleY: 1, duration: 1.4, stagger: 0.07, ease: "expo.inOut" },
    );
    // data-reveal: opacity + 30px rise, once
    $$("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: DIST.reveal,
        autoAlpha: 0,
        delay: Number(el.dataset.delay || 0),
        scrollTrigger: { trigger: el, start: REVEAL_START, once: true },
      });
    });

    // data-stagger: children reveal in sequence
    $$("[data-stagger]").forEach((group) => {
      gsap.from(group.children, {
        y: DIST.reveal,
        autoAlpha: 0,
        stagger: STAGGER.cards,
        scrollTrigger: { trigger: group, start: REVEAL_START, once: true },
      });
    });

    // data-split: headline lines rise through masks. Accessible text is kept by SplitText (aria: auto).
    $$("[data-split]").forEach((el) => {
      SplitText.create(el, {
        type: "words",
        mask: "words",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.words, {
            yPercent: 110,
            duration: DUR.hero,
            stagger: 0.04,
            scrollTrigger: { trigger: el, start: REVEAL_START, once: true },
          });
        },
      });
    });

    // data-scrub-words: words go from dim to full as the reader moves down the page
    $$("[data-scrub-words]").forEach((el) => {
      SplitText.create(el, {
        type: "words",
        autoSplit: true,
        onSplit(self) {
          return gsap.fromTo(
            self.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: EASE.none,
              stagger: 0.1,
              scrollTrigger: {
                trigger: el,
                start: "top 82%",
                end: "bottom 48%",
                scrub: true,
              },
            },
          );
        },
      });
    });

    // data-clip: frame unveils upward (or from the left), like a shutter opening
    $$("[data-clip]").forEach((el) => {
      const from =
        el.dataset.clip === "left"
          ? "inset(0% 100% 0% 0%)"
          : "inset(100% 0% 0% 0%)";
      gsap.fromTo(
        el,
        { clipPath: from },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.3,
          ease: EASE.inOut,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    });

    if (desktop) {
      // data-speed: layers drift at different speeds for depth. 1 = scroll speed.
      $$("[data-speed]").forEach((el) => {
        const speed = Number(el.dataset.speed);
        const d = (1 - speed) * DIST.parallax;
        gsap.fromTo(
          el,
          { y: -d },
          {
            y: d,
            ease: EASE.none,
            scrollTrigger: {
              trigger: el.closest("section") || el,
              start: "top bottom",
              end: "bottom top",
              scrub: SCRUB,
            },
          },
        );
      });

      // data-img-parallax: the photo moves inside a fixed window
      $$("[data-img-parallax]").forEach((frame) => {
        const img = frame.querySelector("img");
        if (!img) return;
        gsap.set(img, { scale: 1.16 });
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: EASE.none,
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: SCRUB,
            },
          },
        );
      });
    }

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
    // The spine draws down the 50% grid line as you move through the three steps
    onMotion(({ motion, desktop }) => {
      if (!motion || !desktop) return;
      const steps = document.querySelector("[data-how-steps]")!;
      steps.classList.add("is-scrub");
      gsap.fromTo(
        "[data-how-spine]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: steps,
            start: "top 60%",
            end: "bottom 60%",
            scrub: SCRUB,
          },
        },
      );
      return () => steps.classList.remove("is-scrub");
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
        gsap.from(note, {
          y: 60,
          autoAlpha: 0,
          duration: 1,
          scrollTrigger: {
            trigger: note,
            containerAnimation: strip,
            start: "left 92%",
            once: true,
          },
        });
      });

      gsap.from(".notes-intro > *", {
        y: 30,
        autoAlpha: 0,
        stagger: 0.08,
        scrollTrigger: { trigger: section, start: "top 70%", once: true },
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
