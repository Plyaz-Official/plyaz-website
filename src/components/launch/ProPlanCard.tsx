"use client";

import { useEffect, useState } from "react";
import { formatPrice, plans, rates, roleList, signupUrl } from "@/data/launch";
import s from "@/app/(marketing)/plans-and-fees/pricing.module.css";

const agentPlan = plans.find(p => p.slug === "agent-premium")!;
const agentRole = roleList.find(r => r.slug === "agent")!;
const scoutRole = roleList.find(r => r.slug === "scout")!;

const proRoles = [
  {
    slug: "agent" as const,
    anchorId: "plan-agent-premium",
    label: "Agent",
    planName: "Agent Premium",
    headline: agentRole.headline,
    focus: agentRole.distinction,
    capabilities: agentRole.action,
    cta: "Join as an agent",
  },
  {
    slug: "scout" as const,
    anchorId: "plan-scout-premium",
    label: "Scout",
    planName: "Scout Premium",
    headline: scoutRole.headline,
    focus: scoutRole.distinction,
    capabilities: scoutRole.action,
    cta: "Join as a scout",
  },
] as const;

export function ProPlanCard() {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const sync = () => {
      if (location.hash === "#plan-scout-premium") setSelected(1);
      else if (location.hash === "#plan-agent-premium") setSelected(0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const active = proRoles[selected];

  return (
    <div className={s.proCard}>
      <span id="plan-agent-premium" className={s.proAnchor} />
      <span id="plan-scout-premium" className={s.proAnchor} />

      <div className={s.proCardTop}>
        <div>
          <span className={s.proBadge}>PRO TIER / {active.planName.toUpperCase()}</span>
          <strong>{formatPrice(agentPlan.price)}</strong>
          <small>{agentPlan.credits} outgoing message credits every month</small>
        </div>

        <div className={s.proToggle} role="group" aria-label="Choose professional role">
          {proRoles.map((role, index) => (
            <button
              key={role.slug}
              type="button"
              aria-pressed={selected === index}
              onClick={() => {
                setSelected(index);
                history.replaceState(null, "", `#${role.anchorId}`);
              }}
            >
              {role.label}
            </button>
          ))}
        </div>
      </div>

      <div key={active.slug} className={s.proCardBody} aria-live="polite">
        <h4>{active.headline}</h4>
        <p className={s.proDistinction}>{active.focus}</p>
        <dl className={s.proFacts}>
          <div>
            <dt>Included monthly credits</dt>
            <dd>{agentPlan.credits} message credits</dd>
          </div>
          <div>
            <dt>What you use it for</dt>
            <dd>{active.capabilities}</dd>
          </div>
          <div>
            <dt>Referral earnings</dt>
            <dd>
              {rates.firstPlanShare}% of a referred first paid plan + {rates.campaignReferralShare}% of PLYAZ’s fee on referred campaign payouts
            </dd>
          </div>
        </dl>
        <div className={s.proActions}>
          <a className="button hot" href={signupUrl(active.slug)}>
            {active.cta}
          </a>
          <a className={s.textLink} href={`/how-it-works#role-${active.slug}`}>
            Read the {active.label.toLowerCase()} guide ↗
          </a>
        </div>
      </div>
    </div>
  );
}
