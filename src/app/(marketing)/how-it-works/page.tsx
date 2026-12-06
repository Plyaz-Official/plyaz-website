import type { Metadata } from "next";
import { GuideScenes } from "@/components/scenes/GuideScenes";
import { DisclosureAnchor } from "@/components/launch/DisclosureAnchor";
import { availability, faq, features, fees, formatPrice, planBenefits, plans, roleList, urls } from "@/data/launch";
import s from "./guide.module.css";

export const metadata: Metadata = { alternates: { canonical: "/how-it-works" }, title: "How PLYAZ works", description: "Explore six football roles, compare plans and see exactly what it costs to message, fund a campaign or withdraw earnings on PLYAZ." };
const sections = ["Roles", "Features", "Plans", "Fees", "FAQ"];

export default function GuidePage() {
  return <>
    <header className={s.intro}><div className="wrap"><h1 data-route-reveal="">How PLYAZ <em>works.</em></h1>
      <p>Follow a player, find a club or fund the next game. See what you can do on PLYAZ and what it costs.</p></div></header>
    <nav className={s.sectionNav} aria-label="Guide sections"><div className="wrap">{sections.map(name => <a key={name} href={"#" + name.toLowerCase()}>{name}</a>)}</div></nav>
    <div className={"wrap " + s.guide}><DisclosureAnchor />
      <section id="roles"><div><h2 data-route-reveal="">Roles</h2><p>Choose the part you play in football.</p></div><div>{roleList.map(role =>
        <details key={role.slug} id={"role-" + role.slug}><summary>{role.name}</summary><div className={s.body}><p>{role.action}</p><p>{role.money}</p><p><b>Start here.</b> {role.start}</p><a href={urls.signup}>Join PLYAZ as {["athlete","ambassador","agent"].includes(role.slug) ? "an" : "a"} {role.name.toLowerCase()} ↗</a></div></details>
      )}</div></section>
      <section id="features"><div><h2 data-route-reveal="">Features</h2><p>From your first post to a campaign payout.</p></div><div>{features.map(feature => <article key={feature.title}><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div><GuideScenes /></section>
      <section id="plans"><div><h2 data-route-reveal="">Plans</h2><p>Monthly subscriptions and a free starting point for clubs.</p></div><div>{plans.map(plan =>
        <details key={plan.slug} id={"plan-" + plan.slug}><summary><span>{plan.name}{plan.trialDays && <small>{plan.trialDays}-day trial</small>}</span><span className={s.price}>{formatPrice(plan.price)}</span></summary><div className={s.body}>{planBenefits(plan).map(benefit => <p key={benefit}>{benefit}</p>)}</div></details>
      )}</div></section>
      <section id="fees"><div><h2 data-route-reveal="">Fees</h2><p>What fans spend, what creators receive and how referrals pay.</p></div><div>{fees.map(group =>
        <details key={group.slug} id={"fee-" + group.slug}><summary>{group.title}</summary><dl className={s.rates}>{group.rows.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></details>
      )}</div></section>
      <section id="faq"><div><h2 data-route-reveal="">FAQ</h2><p>Account help and launch availability.</p></div><div>{faq.map(item =>
        <details key={item.slug} id={"faq-" + item.slug}><summary>{item.title}</summary><div className={s.body}><p>{item.text}</p></div></details>
      )}<details id="launch-availability"><summary>What is unavailable at launch?</summary><div className={s.body}>{availability.map(item => <p key={item.name}>{item.name} {item.status === "switched-off" ? "are built and switched off at launch." : "are unavailable at launch."}</p>)}</div></details>
      <p className={s.help}>Need a hand? <a href={urls.supportEmail}>Contact PLYAZ support</a></p></div></section>
    </div>
  </>;
}
