import { OpenGraphCard } from "@/components/marketing/OpenGraphCard";

export const alt = "How PLYAZ works.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return OpenGraphCard({
    eyebrow: "THE PLATFORM",
    title: "HOW PLYAZ",
    accent: "WORKS.",
    subtitle: "Six football roles, four connected steps, and transparent milestone funding.",
  });
}
