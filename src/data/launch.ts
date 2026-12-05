export const urls = {
  signup: "https://web.plyaz.net/en/sign-up",
  campaigns: "https://web.plyaz.net/en/campaigns",
  blog: "https://web.plyaz.net/en/blog",
  partnerEmail: "mailto:help@plyaz.co.uk?subject=Club%20partnership",
  supportEmail: "mailto:help@plyaz.co.uk",
} as const;

export const roleList = [
  { slug: "fan", name: "Fan", headline: "Follow the player beyond the pitch.", action: "Follow players, send a message, tip after a match or back a campaign.", money: "Buy PLY by card to pay for interactions. Fans cannot earn on PLYAZ.", start: "Find a player to follow or a campaign to back.", image: "role-supporter" },
  { slug: "athlete", name: "Athlete", headline: "Put your next match in front of people.", action: "Post match footage, talk to people following your progress and raise funds in milestones.", money: "Earn from paid messages, posts, tips and campaigns. Outgoing messages and optional subscriptions can cost money.", start: "Add your playing details and share a clip from your last match.", image: "role-player" },
  { slug: "club", name: "Club", headline: "Find a player. Fund the team.", action: "Post a vacancy, contact players and run a campaign for the whole club.", money: "Receive paid interactions and campaign payouts. Pay for outgoing messages or an optional club plan.", start: "Set up your club profile, then publish a vacancy or set your first campaign milestone.", image: "role-club" },
  { slug: "agent", name: "Agent", headline: "Make the next introduction.", action: "Represent players, contact clubs and invite people to PLYAZ with your referral link.", money: "Earn referral commissions and paid interactions. Outgoing messages and an optional subscription can cost money.", start: "Introduce your practice on your profile and find a player or club to contact.", image: "step-in-play" },
  { slug: "scout", name: "Scout", headline: "See the clip. Start a conversation.", action: "Discover players, watch what they post and contact them directly.", money: "Earn referral commissions and paid interactions. Outgoing messages and an optional subscription can cost money.", start: "Search for players and open a conversation about a performance.", image: "step-verified" },
  { slug: "ambassador", name: "Ambassador", headline: "Bring your football community along.", action: "Promote PLYAZ with a personal referral code and invite link.", money: "Earn referral commissions and paid interactions. Your outgoing messages are free.", start: "Share your invite link with someone in your football community.", image: "step-backed" },
] as const;
export type Role = (typeof roleList)[number];

type Price = { kind: "free" } | { kind: "monthly"; euros: number };
interface Plan { slug: string; name: string; price: Price; trialDays?: number; credits?: number; campaign?: { cap: number; fee: number }; creatorCut?: number }
export const plans: readonly Plan[] = [
  { slug: "creator-premium", name: "Creator Premium", price: { kind: "monthly", euros: 29 }, trialDays: 7, credits: 6, creatorCut: 3 },
  { slug: "club-starter", name: "Club Starter", price: { kind: "free" }, campaign: { cap: 15000, fee: 10 } },
  { slug: "club-growth", name: "Club Growth", price: { kind: "monthly", euros: 59 }, credits: 16, campaign: { cap: 150000, fee: 7.5 } },
  { slug: "agent-premium", name: "Agent Premium", price: { kind: "monthly", euros: 99 }, credits: 24 },
  { slug: "scout-premium", name: "Scout Premium", price: { kind: "monthly", euros: 99 }, credits: 24 },
];
export const formatPrice = (price: Price) => price.kind === "free" ? "Free" : `€${price.euros}/month`;
export const rates = { athleteMessagePLY: 1, professionalMessagePLY: 2, freeCreatorCut: 7, dailyNewContacts: 50, minimumCashOutEUR: 25, cashOutPercent: 3, firstPlanShare: 12, releaseDays: 30, campaignReferralShare: 3, earnFee: 0.5, topUp: 3, gbVAT: 20 } as const;

export function planBenefits(plan: Plan) {
  return [
    plan.campaign && `Raise up to €${plan.campaign.cap.toLocaleString("en-GB")} per campaign. The campaign fee is ${plan.campaign.fee}%.`,
    plan.creatorCut && `PLYAZ keeps ${plan.creatorCut}% of creator earnings, compared with ${rates.freeCreatorCut}% on the free plan.`,
    plan.credits && `${plan.credits} message credits each month.`,
  ].filter((s): s is string => typeof s === "string");
}
export const features = [
  { title: "Start an account", text: "Sign up with email and password or Google. A bot check protects signup. Choose one of six roles, complete a short profile and see a welcome tailored to your role." },
  { title: "Find and follow people", text: "Search across PLYAZ to find people and clubs. Everyone can use the feed, share posts, comment and react from day one." },
  { title: "Talk", text: `Send direct messages with file attachments and receive in-app notifications. Fans can start conversations with up to ${rates.dailyNewContacts} new people a day.` },
  { title: "Fund and earn", text: "Fans top up their PLY wallet by card and spend PLY on messages, comments, reactions and tips. Creators receive earnings after fees. Campaigns pay into the in-app wallet as each milestone is met. Agents, scouts and ambassadors can also earn through a personal referral code or invite link." },
] as const;
const creatorPlan = plans.find(plan => plan.slug === "creator-premium")!;
export const fees = [
  { slug: "fan-messages", title: "Fan messages", rows: [
    ["To an athlete or club", `${rates.athleteMessagePLY} PLY`], ["To an agent, scout or ambassador", `${rates.professionalMessagePLY} PLY`], ["To another fan or a developer", "Free"], ["Message with a file, fan to athlete or agent", "2 or 3 PLY"], ["New people a fan can message", `${rates.dailyNewContacts} a day`],
  ] },
  { slug: "wallet", title: "Wallet top-ups and VAT", rows: [
    ["Card top-up fee", `${rates.topUp}%, plus VAT where collected`], ["GB VAT", `${rates.gbVAT}%. Charged when card money enters PLYAZ. GB is the launch collection market.`],
  ] },
  { slug: "earnings", title: "Creator earnings and withdrawals", rows: [
    ["Platform cut on creator earnings", `${rates.freeCreatorCut}% on the free plan, ${creatorPlan.creatorCut}% on Creator Premium`], ["Earn fee", `${rates.earnFee}%`], ["Cash-out", `From €${rates.minimumCashOutEUR}, less a ${rates.cashOutPercent}% withdrawal fee`],
  ] },
  { slug: "referrals", title: "Referral commissions", rows: [
    ["Referred person’s first paid plan", `${rates.firstPlanShare}%, released automatically after ${rates.releaseDays} days`], ["A referred campaign payout", `${rates.campaignReferralShare}% of PLYAZ’s fee on the payout`],
  ] },
] as const;
export const availability = [
  { name: "Coins, ads and the developer platform", status: "switched-off" },
  { name: "Creator Enterprise and Custom plans", status: "unavailable" },
] as const;
export const faq = [
  { slug: "sign-in", title: "How do I recover or protect my account?", text: "Reset your password by email. Turn on two-step sign-in for extra protection and keep your single-use backup codes somewhere safe." },
  { slug: "privacy", title: "How is my data handled?", text: "Sensitive data is encrypted. If you request account erasure, the request stays open until every step is complete." },
  { slug: "receipts", title: "What paperwork comes with a payment?", text: "Each sale, refund and lost dispute receives a numbered receipt, invoice or credit note." },
  { slug: "refunds", title: "Can I request a refund or withdraw from a contract?", text: "Refund requests and withdrawal from contract are available at launch. Staff review refund, dispute and payout queues." },
  { slug: "staff", title: "Who oversees payouts?", text: "A staff-only dashboard shows what PLYAZ has kept and what it owes. Large money movements require a second approver." },
] as const;
