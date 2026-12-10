import { OpenGraphCard } from "@/components/marketing/OpenGraphCard";

export const alt = "PLYAZ plans and fees.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return OpenGraphCard({
    eyebrow: "THE COST",
    title: "PLANS",
    accent: "& FEES.",
    subtitle: "Compare Free, Creator Premium, Club Starter, Club Growth & Pro with a live payout calculator.",
  });
}
