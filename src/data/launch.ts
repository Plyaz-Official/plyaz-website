export const urls = {
  signup: "https://web.plyaz.net/en/sign-up",
  campaigns: "https://web.plyaz.net/en/campaigns",
  blog: "https://web.plyaz.net/en/blog",
  partnerEmail: "mailto:help@plyaz.co.uk?subject=Club%20partnership",
  supportEmail: "mailto:help@plyaz.co.uk",
} as const;

export const roleList = [
  {
    slug: "fan",
    name: "Fan",
    headline: "Follow the player beyond the pitch.",
    action: "Follow players, send a message, tip after a match or back a campaign.",
    money: "Buy PLY by card to pay for interactions. Fans cannot earn on PLYAZ.",
    start: "Find a player to follow or a campaign to back.",
    distinction: "Built purely for following and backing — no earning or outreach pressure.",
    image: "role-supporter",
  },
  {
    slug: "athlete",
    name: "Athlete",
    headline: "Put your next match in front of people.",
    action: "Post match footage, talk to people following your progress and raise funds in milestones.",
    money: "Earn from paid messages, posts, tips and campaigns. Outgoing messages and optional subscriptions can cost money.",
    start: "Add your playing details and share a clip from your last match.",
    distinction: "Own your footage archive and raise milestone funding directly into your wallet.",
    image: "role-player",
  },
  {
    slug: "club",
    name: "Club",
    headline: "Find a player. Fund the team.",
    action: "Post a vacancy, contact players and run a campaign for the whole club.",
    money: "Receive paid interactions and campaign payouts. Pay for outgoing messages or an optional club plan.",
    start: "Set up your club profile, then publish a vacancy or set your first campaign milestone.",
    distinction: "Publish squad vacancies and run team-wide milestone campaigns up to €150,000.",
    image: "role-club",
  },
  {
    slug: "agent",
    name: "Agent",
    headline: "Represent your roster. Open club doors.",
    action: "Manage represented players, pitch dossiers directly to clubs and invite your network with a referral link.",
    money: "Earn referral commissions and paid interactions. Outgoing messages and an optional Pro plan can cost money.",
    start: "List your agency focus on your profile and introduce a player to a recruiting club.",
    distinction: "Representation-led: built for pitching a roster of players to clubs (unlike Scouts, who recruit talent into a club).",
    image: "step-in-play",
  },
  {
    slug: "scout",
    name: "Scout",
    headline: "Spot the footage. Start the trial conversation.",
    action: "Filter match clips by position, track emerging players and invite prospects directly to training or trials.",
    money: "Earn referral commissions and paid interactions. Outgoing messages and an optional Pro plan can cost money.",
    start: "Search match clips by position and open a direct conversation about a player’s performance.",
    distinction: "Discovery-led: built for evaluating match footage and inviting talent to trial (unlike Agents, who represent a player roster).",
    image: "step-verified",
  },
  {
    slug: "ambassador",
    name: "Ambassador",
    headline: "Bring your football community along.",
    action: "Promote PLYAZ with a personal referral code and invite link.",
    money: "Earn referral commissions and paid interactions. Your outgoing messages are free.",
    start: "Share your invite link with someone in your football community.",
    distinction: "Community-led: free outgoing messages and referral commissions across invited plans and campaigns.",
    image: "step-backed",
  },
] as const;

export type Role = (typeof roleList)[number];
export type RoleSlug = Role["slug"];

export function signupUrl(role?: RoleSlug) {
  return role ? `${urls.signup}?role=${encodeURIComponent(role)}` : urls.signup;
}

type Price = { kind: "free" } | { kind: "monthly"; euros: number };
export interface Plan {
  slug: string;
  name: string;
  price: Price;
  trialDays?: number;
  credits?: number;
  campaign?: { cap: number; fee: number };
  creatorCut?: number;
}

export const plans: readonly Plan[] = [
  { slug: "creator-premium", name: "Creator Premium", price: { kind: "monthly", euros: 29 }, trialDays: 7, credits: 6, creatorCut: 3 },
  { slug: "club-starter", name: "Club Starter", price: { kind: "free" }, campaign: { cap: 15000, fee: 10 } },
  { slug: "club-growth", name: "Club Growth", price: { kind: "monthly", euros: 59 }, credits: 16, campaign: { cap: 150000, fee: 7.5 } },
  { slug: "agent-premium", name: "Agent Premium", price: { kind: "monthly", euros: 99 }, credits: 24 },
  { slug: "scout-premium", name: "Scout Premium", price: { kind: "monthly", euros: 99 }, credits: 24 },
];

export const formatPrice = (price: Price) => (price.kind === "free" ? "Free" : `€${price.euros}/month`);

export const rates = {
  plyEUR: 1,
  athleteMessagePLY: 1,
  professionalMessagePLY: 2,
  athleteFileMessagePLY: 2,
  professionalFileMessagePLY: 3,
  freeCreatorCut: 7,
  dailyNewContacts: 50,
  minimumCashOutEUR: 25,
  cashOutPercent: 3,
  firstPlanShare: 12,
  releaseDays: 30,
  campaignReferralShare: 3,
  earnFee: 0.5,
  topUp: 3,
  gbVAT: 20,
  creatorBreakEvenEUR: 725,
  clubGrowthBreakEvenEUR: 2360,
} as const;

export function topUpPreviewPLY(euros = 10) {
  const afterFee = euros * (1 - rates.topUp / 100);
  const ply = afterFee / rates.plyEUR;
  return Number.isInteger(ply) ? String(ply) : ply.toFixed(1);
}

export function planBenefits(plan: Plan) {
  return [
    plan.campaign && `Raise up to €${plan.campaign.cap.toLocaleString("en-GB")} per campaign. The campaign fee is ${plan.campaign.fee}%.`,
    plan.creatorCut && `PLYAZ keeps ${plan.creatorCut}% of creator earnings, compared with ${rates.freeCreatorCut}% on the free plan.`,
    plan.credits && `${plan.credits} message credits each month.`,
  ].filter((s): s is string => typeof s === "string");
}

export const features = [
  { title: "Start an account", text: "Sign up with email and password or Google. A bot check protects signup. Choose one of six roles, complete a short profile and land on a setup tailored to your role." },
  { title: "Find and follow", text: "Search across PLYAZ to find players, scouts and clubs. Everyone can use the feed, share match clips, comment and react from day one." },
  { title: "Talk", text: `Send direct messages with file attachments and receive in-app notifications. Fans can start conversations with up to ${rates.dailyNewContacts} new people a day.` },
  { title: "Fund and earn", text: "Fans top up their PLY wallet by card and spend PLY on messages, reactions and tips. Campaigns release funds into the wallet as each milestone is met." },
] as const;

const creatorPlan = plans.find(plan => plan.slug === "creator-premium")!;

export const fees = [
  {
    slug: "fan-messages",
    title: "Fan messages",
    rows: [
      ["To an athlete or club", `${rates.athleteMessagePLY} PLY (€${rates.athleteMessagePLY * rates.plyEUR})`],
      ["To an agent, scout or ambassador", `${rates.professionalMessagePLY} PLY (€${rates.professionalMessagePLY * rates.plyEUR})`],
      ["Message with a file to an athlete or club", `${rates.athleteFileMessagePLY} PLY (€${rates.athleteFileMessagePLY * rates.plyEUR})`],
      ["Message with a file to an agent, scout or ambassador", `${rates.professionalFileMessagePLY} PLY (€${rates.professionalFileMessagePLY * rates.plyEUR})`],
      ["To another fan", "Free"],
      ["New people a fan can message", `${rates.dailyNewContacts} a day`],
    ],
  },
  {
    slug: "wallet",
    title: "Wallet top-ups and VAT",
    rows: [
      ["PLY value", `1 PLY = €${rates.plyEUR.toFixed(2)}`],
      ["Card top-up fee", `${rates.topUp}% (€10 top-up → ${topUpPreviewPLY(10)} PLY before VAT)`],
      ["GB VAT", `${rates.gbVAT}%. Charged when card money enters PLYAZ in GB, our launch collection market.`],
    ],
  },
  {
    slug: "earnings",
    title: "Creator earnings and withdrawals",
    rows: [
      ["Platform cut on creator earnings", `${rates.freeCreatorCut}% on the free plan, ${creatorPlan.creatorCut}% on Creator Premium`],
      ["Earn fee", `${rates.earnFee}%`],
      ["Cash-out", `From €${rates.minimumCashOutEUR}, less a ${rates.cashOutPercent}% withdrawal fee`],
    ],
  },
  {
    slug: "referrals",
    title: "Referral commissions",
    rows: [
      ["Referred person’s first paid plan", `${rates.firstPlanShare}%, released automatically after ${rates.releaseDays} days`],
      ["A referred campaign payout", `${rates.campaignReferralShare}% of PLYAZ’s fee (e.g. €1,000 raised on Club Starter → €100 PLYAZ fee → you earn €3)`],
    ],
  },
] as const;

export const availability = [
  { name: "Coins, ads and the developer platform", status: "switched-off" },
  { name: "Creator Enterprise and Custom plans", status: "unavailable" },
] as const;

export const faq = [
  { slug: "ply", title: "What is PLY?", text: `PLY is the in-app unit fans use for messages, tips and paid reactions (1 PLY = €${rates.plyEUR.toFixed(2)}). Fans top up their wallet by card — for example, €10 adds ${topUpPreviewPLY(10)} PLY after the ${rates.topUp}% card top-up fee (before applicable VAT).` },
  { slug: "refunds", title: "Can I get PLY back or request a refund?", text: "Yes — send your top-up or purchase details to PLYAZ support to request a refund or contract withdrawal. Approved refunds are returned to your payment method with a numbered credit note." },
  { slug: "under-18", title: "Is it safe for under-18s?", text: "Under-18 players should contact PLYAZ support with a parent, guardian or academy welfare officer before opening an account so we can confirm age and safeguarding consent first." },
  { slug: "staff", title: "How are payouts checked and protected?", text: "Every payout request is reviewed before funds move, and larger payouts are double-checked by two people before release." },
  { slug: "receipts", title: "What paperwork comes with a payment?", text: "Every top-up, plan payment, refund or resolved dispute comes with a numbered receipt, invoice or credit note." },
  { slug: "sign-in", title: "How do I recover or protect my account?", text: "Reset your password by email at any time. You can also turn on two-step sign-in and save single-use backup codes for extra security." },
  { slug: "privacy", title: "How is my data handled?", text: "Sensitive account data is encrypted. If you ask us to delete your account, your erasure request stays open until every step is finished." },
] as const;
