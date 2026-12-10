import { OpenGraphCard } from "@/components/marketing/OpenGraphCard";

export const alt = "PLYAZ Insights. Essays on football pathways and player care.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return OpenGraphCard({
    eyebrow: "EDITORIAL & FIELD NOTES",
    title: "FOOTBALL",
    accent: "INSIGHTS.",
    subtitle: "Essays on academy release, milestone funding, and staying in play after 18.",
  });
}
