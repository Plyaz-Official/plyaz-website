"use client";

import { useEffect, useMemo, useState } from "react";
import { Compass, HelpCircle, Layers, Receipt, UserPlus } from "lucide-react";
import { CoverflowCarousel, type CoverflowSlide } from "@/components/ui/coverflow-carousel";
import { FloatingDock, type DockItem } from "@/components/ui/floating-dock";
import { roleList, signupUrl, urls } from "@/data/launch";

export function GuideRoleDeck() {
  const [selected, setSelected] = useState(1); // Start on Athlete

  useEffect(() => {
    const sync = () => {
      const idx = roleList.findIndex(role => location.hash === `#role-${role.slug}`);
      if (idx >= 0) setSelected(idx);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const slides: CoverflowSlide[] = useMemo(
    () =>
      roleList.map((role, index) => {
        const articleWord =
          role.slug === "athlete" || role.slug === "agent" || role.slug === "ambassador" ? "an" : "a";
        return {
          src: `/media/${role.image}.webp`,
          alt: `${role.name} on PLYAZ`,
          badge: `0${index + 1} / ROLE`,
          title: role.name,
          subtitle: role.headline,
          meta: [
            { label: "DO", value: role.action },
            { label: "MONEY", value: role.money },
            { label: "FIRST STEP", value: role.start },
          ],
          cta: {
            label: `Join as ${articleWord} ${role.name.toLowerCase()}`,
            href: signupUrl(role.slug),
          },
          secondaryCta:
            role.slug === "fan"
              ? { label: "Browse live campaigns ↗", href: urls.campaigns }
              : role.slug === "club"
                ? { label: "Explore club tools ↗", href: "/partners" }
                : undefined,
        };
      }),
    [],
  );

  return (
    <div id="roles-deck">
      {roleList.map(role => (
        <span key={role.slug} id={`role-${role.slug}`} className="sr-only" />
      ))}
      <CoverflowCarousel
        slides={slides}
        selectedIndex={selected}
        onChange={idx => {
          setSelected(idx);
          const hash = `#role-${roleList[idx].slug}`;
          if (typeof window !== "undefined" && location.hash.startsWith("#role-") && location.hash !== hash) {
            history.replaceState(null, "", hash);
          }
        }}
        label="Explore all six PLYAZ roles"
      />
    </div>
  );
}

export function GuideDock() {
  const items: DockItem[] = [
    { title: "The Flow", icon: <Compass className="h-full w-full" />, href: "#journey" },
    { title: "Six Roles", icon: <Layers className="h-full w-full" />, href: "#roles" },
    { title: "FAQ", icon: <HelpCircle className="h-full w-full" />, href: "#faq" },
    { title: "Plans & Fees", icon: <Receipt className="h-full w-full" />, href: "/plans-and-fees" },
    { title: "Join PLYAZ", icon: <UserPlus className="h-full w-full" />, href: signupUrl(), accent: true },
  ];

  return <FloatingDock items={items} />;
}
