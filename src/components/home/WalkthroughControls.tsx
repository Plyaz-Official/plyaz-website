"use client";

export function WalkthroughControls() {
  function step(direction: number) {
    const track = document.getElementById("walkthrough-track");
    const card = track?.querySelector(".note");
    if (track && card) {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      track.scrollBy({
        left: direction * (card.clientWidth + gap),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }

  return <div className="walkthrough-controls wrap">
    <button type="button" aria-label="Previous product example" aria-controls="walkthrough-track" onClick={() => step(-1)}>←</button>
    <button type="button" aria-label="Next product example" aria-controls="walkthrough-track" onClick={() => step(1)}>→</button>
    <noscript><style>{".walkthrough-controls{display:none!important}"}</style></noscript>
  </div>;
}
