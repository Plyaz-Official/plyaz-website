"use client";

import { useEffect, useState } from "react";

export function GuideIndex({sections, className}: {sections: {id: string; label: string}[]; className: string}) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const targets = sections.flatMap(section => {
      const node = document.getElementById(section.id);
      return node ? [node] : [];
    });
    function update() {
      const top = document.querySelector('[aria-label="Guide sections"]')?.getBoundingClientRect().bottom ?? 0;
      const active = targets.filter(node => node.getBoundingClientRect().top <= top + 40).at(-1);
      setCurrent(active?.id ?? "");
    }
    const observer = new IntersectionObserver(update, {rootMargin: "-24% 0px -65% 0px"});
    targets.forEach(node => observer.observe(node));
    window.addEventListener("hashchange", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", update);
    };
  }, [sections]);

  return <nav className={className} aria-label="Guide sections"><div className="wrap">
    {sections.map(({id, label}) => <a key={id} href={`#${id}`} aria-current={id === current ? "location" : undefined}>{label}</a>)}
  </div></nav>;
}
