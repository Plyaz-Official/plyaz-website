export interface SampleCardData {
  label: string;
  name: string;
  line: string;
  meta: string;
  value: string;
  progress?: number;
  videoSrc?: string;
  videoPoster?: string;
  telemetry?: string;
}

export const perspectives = [
  { title: "The player", src: "/media/step-in-play.webp", alt: "A footballer on the pitch", caption: "The player posts a clip from Saturday’s match." },
  { title: "The scout", src: "/media/step-verified.webp", alt: "A scene from a football ground", caption: "A scout finds the player, watches the clip and sends a trial invitation." },
  { title: "The fan", src: "/media/role-supporter.webp", alt: "Supporters at a football match", caption: "A fan backs the player’s campaign for travel to the trial." },
  { title: "The club", src: "/media/role-club.webp", alt: "A coach talking with a player on the touchline", caption: "A local club publishes a left-back vacancy ahead of Thursday training." },
  { title: "The agent", src: "/media/after-release.webp", alt: "Footballs carried across an evening pitch", caption: "An agent sends a released midfielder’s season reel to a Step 4 head coach." },
  { title: "The ambassador", src: "/media/step-backed.webp", alt: "Players huddling together before kick-off", caption: "An ambassador brings a grassroots squad onto PLYAZ and earns referral rewards." },
] as const;

export const samples: readonly SampleCardData[] = [
  {
    label: "Match clip · Feed",
    name: "Saturday’s match clip",
    line: "A first touch on the turn. The full move from midfield.",
    meta: "Match footage",
    value: "00:24",
    videoSrc: "/media/next-game-wide.mp4",
    videoPoster: "/media/next-game-poster.webp",
    telemetry: "LIVE CLIP · 1ST TOUCH",
  },
  { label: "Direct message · Messages", name: "An invitation to trial", line: "I saw your clip. Are you free to train with us on Thursday?", meta: "Attachment", value: "Trial details.pdf" },
  { label: "Milestone · Wallet", name: "Travel to the trial", line: "The first milestone covers the return train fare.", meta: "✓ Milestone funded", value: "€60 of €60", progress: 100 },
  { label: "Squad vacancy · Club", name: "U21 Left-back needed", line: "Tue & Thu 19:00 sessions · Step 5 first-team pathway.", meta: "Open trials", value: "North London" },
  { label: "Introduction · Agent", name: "Midfielder pitched to club", line: "19yo box-to-box · released U18 scholar, 22 full appearances.", meta: "Attached", value: "Season dossier.pdf" },
  { label: "Community · Ambassador", name: "Grassroots invite link", line: "€1,000 club campaign funded → €100 fee → €3 referral earned.", meta: "Wallet reward", value: "3% of fee", progress: 100 },
];

export const guideFeatureSamples: readonly (SampleCardData & { src: string; alt: string; description: string })[] = [
  {
    label: "Feed · Player profile",
    name: "Midfielder season reel",
    line: "Eight clean progressions under press from last Tuesday’s floodlit fixture.",
    meta: "Verified clip",
    value: "01:12",
    src: "/media/role-player.webp",
    alt: "Football boots and ball ready beside the touchline",
    description: "Players build a living record of match clips that scouts, agents and clubs can filter by position.",
  },
  {
    label: "Messages · Agent to club",
    name: "Introduction to Northside FC",
    line: "Sharing Amir’s full match reel and availability for next week’s U21 friendly.",
    meta: "Attachment",
    value: "Player dossier.pdf",
    src: "/media/role-club.webp",
    alt: "A coach reviewing match notes pitchside",
    description: "Agents and scouts attach dossiers or trial sheets directly inside one thread — no cold social DMs.",
  },
  {
    label: "Wallet · Club campaign",
    name: "U19 cup away-coach fund",
    line: "Supporters and parents clear the transport milestone before Saturday kick-off.",
    meta: "✓ Milestone funded",
    value: "€480 of €480",
    progress: 100,
    src: "/media/step-backed.webp",
    alt: "A football squad huddling together before kick-off",
    description: "Every campaign funds in transparent milestones. Once €480 of €480 is reached, funds credit the club wallet.",
  },
];

export const homeFollowUpSamples: readonly SampleCardData[] = [
  {
    label: "Agent → Club thread",
    name: "A player introduced to a club",
    line: "Released at 18, back in contention by Thursday with his full clip dossier attached.",
    meta: "Dossier attached",
    value: "Northside FC · U21",
  },
  {
    label: "Club → Supporter milestone",
    name: "Away-day coach funded",
    line: "Thirty-two supporters chip in to cover the squad’s cup travel milestone.",
    meta: "✓ Milestone funded",
    value: "€480 of €480",
    progress: 100,
  },
];

export function ProductSample({
  index,
  card,
  src,
  full = false,
}: {
  index?: number;
  card?: SampleCardData;
  src?: string;
  full?: boolean;
}) {
  const sample = card ?? samples[index ?? 0];
  const imageSrc = src ?? (index !== undefined ? perspectives[index]?.src : undefined);
  return (
    <div className={full ? "product-sample sample-full" : "product-sample"}>
      {full && imageSrc && <img loading="lazy" src={imageSrc} alt="" />}
      {!full && sample.videoSrc && (
        <div className="sample-video-strip" aria-hidden="true">
          <video
            src={sample.videoSrc}
            poster={sample.videoPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          {sample.telemetry && <span>{sample.telemetry}</span>}
        </div>
      )}
      <div className="sample-body">
        <span className="sample-label">{sample.label}</span>
        <strong>{sample.name}</strong>
        <p>{sample.line}</p>
        {sample.progress !== undefined && (
          <div className="sample-meter" aria-hidden="true">
            <span style={{ width: `${sample.progress}%` }} />
          </div>
        )}
        <div className="sample-meta">
          <span>{sample.meta}</span>
          <b>{sample.value}</b>
        </div>
      </div>
    </div>
  );
}
