"use client";

import { useEffect, useState } from "react";
import { plans, rates } from "@/data/launch";
import { AnimatedNumber } from "@/components/ui/animated-number";
import "./fee-calculator.css";

const clubPlans = plans
  .filter(plan => plan.campaign)
  .map(plan => ({
    slug: plan.slug,
    name: plan.name,
    monthly: plan.price.kind === "monthly" ? plan.price.euros : 0,
    cap: plan.campaign!.cap,
    fee: plan.campaign!.fee,
  }));

const creatorPremium = plans.find(plan => plan.slug === "creator-premium")!;
const creatorMonthly = creatorPremium.price.kind === "monthly" ? creatorPremium.price.euros : 29;
const premiumCut = creatorPremium.creatorCut ?? 3;

const money = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
});

function round2(n: number) {
  return Math.round(n * 100) / 100;
}

export function FeeCalculator() {
  const [mode, setMode] = useState<"club" | "creator">("club");
  const [clubChoice, setClubChoice] = useState(0);
  const [clubAmount, setClubAmount] = useState(5000);
  const [creatorAmount, setCreatorAmount] = useState(800);
  const [includeCashOut, setIncludeCashOut] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      const h = location.hash;
      if (h.includes("creator")) setMode("creator");
      else if (h.includes("club")) setMode("club");
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const plan = clubPlans[clubChoice];
  const raised = Math.min(Math.max(0, clubAmount), plan.cap);
  const clubFee = round2((raised * plan.fee) / 100);
  const clubWallet = round2(raised - clubFee);
  const clubWithdrawalFee =
    includeCashOut && clubWallet >= rates.minimumCashOutEUR
      ? round2((clubWallet * rates.cashOutPercent) / 100)
      : 0;
  const clubNet = round2(clubWallet - clubWithdrawalFee);
  const clubBreakEvenPct = Math.min(100, Math.round((raised / rates.clubGrowthBreakEvenEUR) * 100));
  const clubCleared = raised >= rates.clubGrowthBreakEvenEUR;
  const clubGrowthSavings = round2(raised * 0.025 - 59);

  const gross = Math.min(Math.max(0, creatorAmount), 25000);
  const earnFeeAmt = round2((gross * rates.earnFee) / 100);
  const freeCutAmt = round2((gross * rates.freeCreatorCut) / 100);
  const premCutAmt = round2((gross * premiumCut) / 100);

  const freeWallet = round2(Math.max(0, gross - freeCutAmt - earnFeeAmt));
  const premWallet = round2(Math.max(0, gross - premCutAmt - earnFeeAmt));

  const freeCashOutFee =
    includeCashOut && freeWallet >= rates.minimumCashOutEUR
      ? round2((freeWallet * rates.cashOutPercent) / 100)
      : 0;
  const premCashOutFee =
    includeCashOut && premWallet >= rates.minimumCashOutEUR
      ? round2((premWallet * rates.cashOutPercent) / 100)
      : 0;

  const freeKeep = round2(freeWallet - freeCashOutFee);
  const premKeepBeforeSub = round2(premWallet - premCashOutFee);
  const premNetAfterSub = round2(premKeepBeforeSub - creatorMonthly);
  const creatorBreakEvenPct = Math.min(100, Math.round((gross / rates.creatorBreakEvenEUR) * 100));
  const creatorCleared = gross > rates.creatorBreakEvenEUR;
  const creatorNetGain = round2(premNetAfterSub - freeKeep);

  return (
    <div className="fee-calculator">
      <div className="fee-calculator-inputs">
        <div className="fee-mode-switch" role="tablist" aria-label="Calculator type">
          <button type="button" role="tab" aria-selected={mode === "club"} onClick={() => setMode("club")}>
            Club campaign
          </button>
          <button type="button" role="tab" aria-selected={mode === "creator"} onClick={() => setMode("creator")}>
            Creator earnings
          </button>
        </div>

        {mode === "club" ? (
          <>
            <fieldset>
              <legend>Club plan</legend>
              <div className="fee-calculator-options">
                {clubPlans.map((item, index) => (
                  <label key={item.slug} data-selected={clubChoice === index}>
                    <input
                      type="radio"
                      name="club-fee-plan"
                      checked={clubChoice === index}
                      onChange={() => {
                        setClubChoice(index);
                        setClubAmount(value => Math.min(value, item.cap));
                      }}
                    />
                    {item.name}
                    <span>
                      {item.fee}% fee · {item.monthly === 0 ? "Free" : `€${item.monthly}/mo`}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="fee-calculator-amount" htmlFor="campaign-amount">
              Amount raised <span>up to {money.format(plan.cap)}</span>
            </label>
            <div className="fee-calculator-field">
              <span aria-hidden="true">€</span>
              <input
                id="campaign-amount"
                type="number"
                min="0"
                max={plan.cap}
                step="100"
                inputMode="decimal"
                value={clubAmount}
                onChange={event => setClubAmount(Number(event.target.value) || 0)}
              />
            </div>
            <input
              className="fee-range"
              type="range"
              min="0"
              max="10000"
              step="100"
              aria-label="Adjust club campaign amount"
              value={Math.min(10000, clubAmount)}
              onChange={event => setClubAmount(Number(event.target.value))}
            />
            <div className="fee-presets" aria-label="Quick campaign amounts">
              {[1000, rates.clubGrowthBreakEvenEUR, 5000, 15000].map(preset => (
                <button key={preset} type="button" onClick={() => setClubAmount(Math.min(preset, plan.cap))}>
                  €{preset.toLocaleString("en-GB")}
                  {preset === rates.clubGrowthBreakEvenEUR ? " · break-even" : ""}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <label className="fee-calculator-amount" htmlFor="creator-amount">
              Monthly creator earnings <span>messages, posts &amp; tips</span>
            </label>
            <div className="fee-calculator-field">
              <span aria-hidden="true">€</span>
              <input
                id="creator-amount"
                type="number"
                min="0"
                max="25000"
                step="25"
                inputMode="decimal"
                value={creatorAmount}
                onChange={event => setCreatorAmount(Number(event.target.value) || 0)}
              />
            </div>
            <input
              className="fee-range"
              type="range"
              min="0"
              max="2000"
              step="25"
              aria-label="Adjust monthly creator earnings"
              value={Math.min(2000, creatorAmount)}
              onChange={event => setCreatorAmount(Number(event.target.value))}
            />
            <div className="fee-presets" aria-label="Quick creator earning amounts">
              {[100, 400, rates.creatorBreakEvenEUR, 1500].map(preset => (
                <button key={preset} type="button" onClick={() => setCreatorAmount(preset)}>
                  €{preset.toLocaleString("en-GB")}
                  {preset === rates.creatorBreakEvenEUR ? " · break-even" : ""}
                </button>
              ))}
            </div>
          </>
        )}

        <label className="fee-cashout-toggle">
          <input
            type="checkbox"
            checked={includeCashOut}
            onChange={event => setIncludeCashOut(event.target.checked)}
          />
          <span>
            Include {rates.cashOutPercent}% withdrawal fee (cashing out €{rates.minimumCashOutEUR}+)
          </span>
        </label>
      </div>

      {mode === "club" ? (
        <div className="fee-calculator-result" data-detent={clubCleared ? "cleared" : undefined} aria-live="polite">
          <span>{includeCashOut ? "ESTIMATED BANK PAYOUT" : "ESTIMATED CLUB WALLET CREDIT"}</span>
          <strong><AnimatedNumber value={clubNet} format={n => money.format(n)} /></strong>
          <div className="fee-meter" aria-hidden="true">
            <span style={{ width: `${clubBreakEvenPct}%` }} />
          </div>
          <dl>
            <div>
              <dt>Campaign raised</dt>
              <dd>{money.format(raised)}</dd>
            </div>
            <div>
              <dt>PLYAZ campaign fee ({plan.fee}%)</dt>
              <dd>−{money.format(clubFee)}</dd>
            </div>
            {includeCashOut && (
              <div>
                <dt>Cash-out fee ({rates.cashOutPercent}%)</dt>
                <dd>{clubWallet >= rates.minimumCashOutEUR ? `−${money.format(clubWithdrawalFee)}` : "Below €25 min"}</dd>
              </div>
            )}
          </dl>

          <div className="fee-ticket-stub">
            <div className="fee-stub-meta">
              <span>STUB #PLY-2360</span>
              <b>{clubCleared ? "GROWTH PAYS FOR ITSELF" : "STARTER OPTIMAL"}</b>
            </div>
            <p>
              {clubCleared
                ? `Break-even cleared — Club Growth saves +${money.format(Math.max(0, clubGrowthSavings))}/mo over Starter (plus 16 credits).`
                : `€${Math.max(0, rates.clubGrowthBreakEvenEUR - raised).toLocaleString("en-GB")} away from the €2,360/mo Club Growth break-even.`}
            </p>
          </div>
        </div>
      ) : (
        <div className="fee-calculator-result" data-detent={creatorCleared ? "cleared" : undefined} aria-live="polite">
          <span>FREE PLAN VS CREATOR PREMIUM (€{creatorMonthly}/MO)</span>
          <div className="fee-compare-pair">
            <div>
              <small>Free plan ({rates.freeCreatorCut}% cut)</small>
              <strong><AnimatedNumber value={freeKeep} format={n => money.format(n)} /></strong>
            </div>
            <div>
              <small>Creator Premium ({premiumCut}% cut)</small>
              <strong><AnimatedNumber value={premKeepBeforeSub} format={n => money.format(n)} /></strong>
              <em>{money.format(premNetAfterSub)} after €{creatorMonthly}/mo plan</em>
            </div>
          </div>
          <div className="fee-meter" aria-hidden="true">
            <span style={{ width: `${creatorBreakEvenPct}%` }} />
          </div>
          <dl>
            <div>
              <dt>Earn fee ({rates.earnFee}%)</dt>
              <dd>−{money.format(earnFeeAmt)}</dd>
            </div>
            <div>
              <dt>Platform cut saved on Premium</dt>
              <dd>+{money.format(round2(freeCutAmt - premCutAmt))}/mo</dd>
            </div>
            {includeCashOut && (
              <div>
                <dt>Cash-out fee ({rates.cashOutPercent}%)</dt>
                <dd>{freeWallet >= rates.minimumCashOutEUR ? `−${money.format(premCashOutFee)}` : "Below €25 min"}</dd>
              </div>
            )}
          </dl>

          <div className="fee-ticket-stub">
            <div className="fee-stub-meta">
              <span>STUB #PLY-0725</span>
              <b>{creatorCleared ? "PREMIUM PAYS FOR ITSELF" : "FREE TIER OPTIMAL"}</b>
            </div>
            <p>
              {creatorCleared
                ? `Break-even cleared — you keep +${money.format(creatorNetGain)}/mo net after the €${creatorMonthly} subscription.`
                : `€${Math.max(0, Math.round(rates.creatorBreakEvenEUR - gross)).toLocaleString("en-GB")} away from the €725/mo Creator Premium break-even.`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
