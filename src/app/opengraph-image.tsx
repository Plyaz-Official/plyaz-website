import { OpenGraphCard } from "@/components/marketing/OpenGraphCard";

export const alt = "PLYAZ. Keep football dreams alive.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return OpenGraphCard({
    eyebrow: "THE GAME CONTINUES",
    title: "KEEP FOOTBALL",
    accent: "DREAMS ALIVE.",
    subtitle: "Connecting players, scouts, clubs and fans through footage, discovery and milestone support.",
  });
}
