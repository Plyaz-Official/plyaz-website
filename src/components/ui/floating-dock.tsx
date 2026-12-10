"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  type MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

export type DockItem = {
  title: string;
  icon: React.ReactNode;
  href: string;
  accent?: boolean;
};

export function FloatingDock({
  items,
  desktopClassName,
  mobileClassName,
}: {
  items: DockItem[];
  desktopClassName?: string;
  mobileClassName?: string;
}) {
  return (
    <nav className="plyaz-dock-shell" aria-label="Quick page navigation">
      <FloatingDockDesktop items={items} className={desktopClassName} />
      <FloatingDockMobile items={items} className={mobileClassName} />
    </nav>
  );
}

function FloatingDockMobile({
  items,
  className,
}: {
  items: DockItem[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0b0b0b]/92 p-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.55)] backdrop-blur-xl md:hidden",
        className,
      )}
    >
      {items.map(item => (
        <a
          key={item.title}
          href={item.href}
          aria-label={item.title}
          className={cn(
            "flex h-10 items-center justify-center gap-1.5 rounded-full px-3 text-[11px] font-semibold tracking-wide whitespace-nowrap transition-colors",
            item.accent
              ? "bg-gradient-to-br from-[#ffa132] to-[#ff4d00] px-3.5 text-black"
              : "bg-white/[0.06] text-white/85 active:bg-white/15",
          )}
        >
          <span className="h-4 w-4 shrink-0">{item.icon}</span>
          {item.accent && <span>{item.title}</span>}
        </a>
      ))}
    </div>
  );
}

function FloatingDockDesktop({
  items,
  className,
}: {
  items: DockItem[];
  className?: string;
}) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={e => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "hidden h-14 items-end gap-3 rounded-full border border-white/15 bg-[#0b0b0b]/88 px-3.5 pb-2.5 shadow-[0_18px_48px_rgba(0,0,0,0.45)] backdrop-blur-xl md:flex",
        className,
      )}
    >
      {items.map(item => (
        <DockIconContainer mouseX={mouseX} key={item.title} {...item} />
      ))}
    </motion.div>
  );
}

function DockIconContainer({
  mouseX,
  title,
  icon,
  href,
  accent,
}: DockItem & { mouseX: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, val => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(distance, [-130, 0, 130], [36, 56, 36]);
  const heightTransform = useTransform(distance, [-130, 0, 130], [36, 56, 36]);
  const iconTransform = useTransform(distance, [-130, 0, 130], [17, 26, 17]);

  const width = useSpring(widthTransform, { mass: 0.1, stiffness: 170, damping: 14 });
  const height = useSpring(heightTransform, { mass: 0.1, stiffness: 170, damping: 14 });
  const iconSize = useSpring(iconTransform, { mass: 0.1, stiffness: 170, damping: 14 });

  const [hovered, setHovered] = useState(false);

  return (
    <a href={href} aria-label={title}>
      <motion.div
        ref={ref}
        style={{ width, height }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={cn(
          "relative flex aspect-square items-center justify-center rounded-full border transition-colors",
          accent
            ? "border-transparent bg-gradient-to-br from-[#ffa132] to-[#ff4d00] text-black"
            : "border-white/12 bg-[#161616] text-white/85 hover:border-[#ffa132]/60 hover:text-white",
        )}
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 8, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 3, x: "-50%" }}
              className="pointer-events-none absolute -top-9 left-1/2 w-fit rounded-full border border-white/15 bg-[#0b0b0b] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-white uppercase whitespace-nowrap shadow-lg"
            >
              {title}
            </motion.div>
          )}
        </AnimatePresence>
        <motion.div
          style={{ width: iconSize, height: iconSize }}
          className="flex items-center justify-center"
        >
          {icon}
        </motion.div>
      </motion.div>
    </a>
  );
}

export default FloatingDock;
