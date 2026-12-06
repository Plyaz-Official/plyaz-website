import { gsap } from "gsap";

// Keep one decode in flight. If scrolling gets ahead, seek straight to the latest frame.
function filmSeek(video: HTMLVideoElement, src: string) {
  let target = 0;
  let frame = -1;
  const events = new AbortController();
  const options = { signal: events.signal };
  const scene = video.closest(".hero-scene");

  function draw() {
    if (video.seeking || !Number.isFinite(video.duration)) return;
    const next = Math.round(target * (video.duration - 1 / 24) * 24);
    if (next === frame) return;
    frame = next;
    video.currentTime = Math.max(0, next / 24);
  }
  video.addEventListener("loadedmetadata", draw, options);
  video.addEventListener("seeked", draw, options);
  video.addEventListener("loadeddata", () => scene?.classList.add("film-ready"), options);
  video.addEventListener("error", () => scene?.classList.remove("film-ready"), options);

  function seek(progress: number) {
    target = Math.min(1, Math.max(0, progress));
    if (!video.hasAttribute("src")) {
      // Keep the poster as the only first-paint media. Fetch film on interaction.
      if (progress <= 0) return;
      video.src = src;
      video.preload = "auto";
    }
    draw();
  }

  function dispose() {
    events.abort();
    scene?.classList.remove("film-ready");
    if (video.hasAttribute("src")) {
      video.removeAttribute("src");
      video.preload = "none";
      video.load();
    }
  }

  return { seek, dispose };
}

export function animateHero(hero: HTMLElement, phone: boolean) {
  const video = hero.querySelector<HTMLVideoElement>(".hero-film");
  const strips = hero.querySelectorAll(".hero-handoff .photo-strip");
  const stage = hero.querySelector<HTMLElement>(".hero-stage");
  const src = phone ? video?.dataset.phoneSrc : video?.dataset.wideSrc;
  if (!video || !src || !stage) return;

  const film = filmSeek(video, src);
  const playhead = { progress: 0 };
  const sequence = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: () => `top top+=${parseFloat(getComputedStyle(stage).top) || 0}`,
      end: () => `+=${Math.max(1, hero.offsetHeight - stage.offsetHeight)}`,
      scrub: .22,
      invalidateOnRefresh: true,
    },
  });
  sequence
    .to(playhead, { progress: 1, duration: .89, ease: "none", onUpdate: () => film.seek(playhead.progress) }, 0)
    .fromTo(strips,
      { clipPath: "inset(100% 0 0 0)" },
      { clipPath: "inset(0% 0 0 0)", duration: .18, stagger: .036, ease: "power2.inOut" }, .77);
  const heading = hero.querySelector(".hero-title");
  if (!phone && heading) {
    sequence.to(heading, { yPercent: -6, opacity: .84, duration: .38, ease: "power2.out" }, .57);
  }
  return film.dispose;
}
