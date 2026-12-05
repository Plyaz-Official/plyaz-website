export const perspectives = [
  {title: "The player", src: "/media/step-in-play.webp", alt: "A footballer on the pitch", caption: "The player posts a clip from Saturday’s match."},
  {title: "The scout", src: "/media/step-verified.webp", alt: "A scene from a football ground", caption: "A scout finds the player, watches the clip and sends a message."},
  {title: "The fan", src: "/media/role-supporter.webp", alt: "Supporters at a football match", caption: "A fan backs the player’s campaign for travel to a trial."},
];

export const samples = [
  {label: "Example post", name: "Saturday’s match clip", line: "A first touch on the turn. The full move from midfield.", meta: "Match footage", value: "00:24"},
  {label: "Example conversation", name: "An invitation to trial", line: "I saw your clip. Are you free to train with us on Thursday?", meta: "Attachment", value: "Trial details.pdf"},
  {label: "Example campaign", name: "Travel to the trial", line: "The first milestone covers the return train fare.", meta: "Milestone funded", value: "€60 of €60"},
];

export function ProductSample({index, full = false}: {index: number; full?: boolean}) {
  const sample = samples[index];
  return <div className={full ? "product-sample sample-full" : "product-sample"}>
    {full && <img loading="lazy" src={perspectives[index].src} alt=""/>}
    <div className="sample-body">
      <span className="sample-label">{sample.label}</span>
      <strong>{sample.name}</strong>
      {full && <p>{sample.line}</p>}
      {index === 2 && <div className="sample-meter" aria-hidden="true"/>}
      <div className="sample-meta"><span>{sample.meta}</span><b>{sample.value}</b></div>
    </div>
  </div>;
}
