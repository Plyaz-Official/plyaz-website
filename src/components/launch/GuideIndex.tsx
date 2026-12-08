"use client";

import { useEffect, useRef, useState } from "react";

export function GuideIndex({
  sections,
  className,
  label = "Guide sections",
}: {
  sections: { id: string; label: string; detail?: string }[];
  className: string;
  label?: string;
}) {
  const [current, setCurrent] = useState(sections[0]?.id ?? "");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let raf = 0;
    function compute() {
      raf = 0;
      const targets = sections.flatMap(section => {
        const node = document.getElementById(section.id);
        return node ? [node] : [];
      });
      if (!targets.length) return;
      const barBottom = navRef.current?.getBoundingClientRect().bottom ?? 96;
      const active = targets.filter(node => node.getBoundingClientRect().top <= barBottom + 64).at(-1);
      setCurrent(active?.id ?? targets[0].id);
    }
    function schedule() {
      if (!raf) raf = window.requestAnimationFrame(compute);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("hashchange", schedule);
    compute();
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [sections]);

  return (
    <nav ref={navRef} className={className} aria-label={label}>
      <div className="wrap">
        {sections.map(({ id, label: text, detail }) => (
          <a key={id} href={`#${id}`} aria-current={id === current ? "location" : undefined}>
            <span>{text}</span>
            {detail && <strong>{detail}</strong>}
          </a>
        ))}
      </div>
    </nav>
  );
}
