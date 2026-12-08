import { BrandLockup } from "./BrandLockup";
import { ScriptAccent } from "./ScriptAccent";
import { urls } from "@/data/launch";

type Action = { label: string; href: string };

export function ClosingFrame({
  title,
  accent,
  description,
  primary,
  secondary,
}: {
  title: string;
  accent: string;
  description: string;
  primary: Action;
  secondary: Action;
}) {
  return (
    <section className="closing-frame" aria-labelledby="closing-title">
      <div className="wrap closing-frame-inner">
        <div className="closing-frame-copy">
          <h2 id="closing-title" data-route-reveal="">
            {title} <ScriptAccent>{accent}</ScriptAccent>
          </h2>
          <p>{description}</p>
        </div>
        <div className="actions">
          <a className="button hot" href={primary.href}>
            {primary.label}
          </a>
          <a className="button closing-secondary" href={secondary.href}>
            {secondary.label}
          </a>
        </div>
      </div>
    </section>
  );
}

const linkGroups = [
  {
    heading: "Explore",
    links: [
      ["How it works", "/how-it-works"],
      ["Clubs & partners", "/partners"],
      ["Plans & fees", "/plans-and-fees"],
      ["Browse campaigns", urls.campaigns],
      ["Insights", "/insights"],
    ],
  },
  {
    heading: "Support",
    links: [
      ["Account help", "/how-it-works#faq"],
      ["Contact PLYAZ", urls.supportEmail],
    ],
  },
  {
    heading: "Community",
    links: [
      ["PLYAZ Community", "https://community.plyaz.co.uk/"],
      ["Instagram", "https://www.instagram.com/plyaz_/"],
      ["LinkedIn", "https://www.linkedin.com/company/plyaz"],
      ["X", "https://x.com/Plyaz_"],
    ],
  },
];

export function FinalFrame() {
  return (
    <footer className="site-end">
      <div className="wrap">
        <div className="footer-fulltime">
          <span className="eyebrow footer-fulltime-tag">90′ / FULL-TIME</span>
          <a className="button hot footer-join" href={urls.signup}>
            Join PLYAZ <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="footer-links">
          {linkGroups.map(({ heading, links }) => (
            <nav key={heading} aria-label={heading}>
              <h2>{heading}</h2>
              <ul>
                {links.map(([label, href]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} PLYAZ</span>
          <nav aria-label="Legal">
            <a href="/legal/terms-of-service">Terms</a>
            <a href="/legal/privacy-policy">Privacy</a>
            <a href="/legal/cookie-policy">Cookies</a>
          </nav>
        </div>
        <a href="/" className="footer-lockup footer-lockup-bleed" aria-label="PLYAZ home">
          <BrandLockup light />
        </a>
      </div>
    </footer>
  );
}
