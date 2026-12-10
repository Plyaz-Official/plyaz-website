import { OpenGraphCard } from "@/components/marketing/OpenGraphCard";

export const alt = "Run your club on PLYAZ.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return OpenGraphCard({
    eyebrow: "CLUBS & PARTNERS",
    title: "RUN YOUR CLUB",
    accent: "ON PLYAZ.",
    subtitle: "Publish squad vacancies, invite players from verified match clips, and fund away travel.",
  });
}
