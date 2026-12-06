import { formatPrice, plans, rates } from "@/data/launch";
import s from "./launch.module.css";

export function Costs() {
  const club = plans.find(p => p.slug === "club-starter")!;
  const creator = plans.find(p => p.slug === "creator-premium")!;
  const comparisons = [
    { label: club.name, value: formatPrice(club.price), href: "#plan-" + club.slug, text: "See club campaign limits" },
    { label: creator.name, value: formatPrice(creator.price), href: "#plan-" + creator.slug, text: `Explore the ${creator.trialDays}-day trial` },
    { label: "Fan message to an athlete", value: `${rates.athleteMessagePLY} PLY`, href: "#fee-fan-messages", text: "Compare message rates" },
  ];
  return <section className={s.costs}><div className="wrap">
    <h2 className={s.heading} data-route-reveal="">What it costs</h2>
    <div className={s.costRows} data-route-reveal="group">{comparisons.map(item => <a key={item.href} href={"/plans-and-fees" + item.href}><span>{item.label}</span><strong>{item.value}</strong><span>{item.text} <i aria-hidden="true">↗</i></span></a>)}</div>
  </div></section>;
}
