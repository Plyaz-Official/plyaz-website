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

const departments = [
  {
    eyebrow: "PLAYERS & FANS",
    label: "help@plyaz.co.uk",
    href: urls.supportEmail,
    note: "Account help, refunds & safeguarding",
  },
  {
    eyebrow: "CLUBS & AFTERCARE",
    label: "Partner with PLYAZ ↗",
    href: "/partners#after-release",
    note: "Squad recruitment & academy release pathways",
  },
  {
    eyebrow: "PLANS & PAYOUTS",
    label: "Open fee calculator ↗",
    href: "/plans-and-fees#calculator",
    note: "Transparent euro & PLY breakdowns",
  },
  {
    eyebrow: "BASE",
    label: "London, UK",
    href: "/insights",
    note: "Read PLYAZ Insights & field notes →",
  },
] as const;

const quickLinks = [
  ["How it works", "/how-it-works"],
  ["Clubs & partners", "/partners"],
  ["Plans & fees", "/plans-and-fees"],
  ["Insights", "/insights"],
  ["Campaigns ↗", urls.campaigns],
  ["Community ↗", "https://community.plyaz.co.uk/"],
] as const;

const socials = [
  ["Instagram", "https://www.instagram.com/plyaz_/"],
  ["LinkedIn", "https://www.linkedin.com/company/plyaz"],
  ["X", "https://x.com/Plyaz_"],
] as const;

export function FinalFrame() {
  return (
    <footer className="site-end">
      <div className="wrap footer-shell">
        <div className="footer-fulltime">
          <span className="eyebrow footer-fulltime-tag">90′ / FULL-TIME</span>
          <div className="footer-fulltime-meta">
            <span>THE JOURNEY IS STILL IN PLAY</span>
            <a className="footer-fulltime-link" href={urls.signup}>
              Open account ↗
            </a>
          </div>
        </div>

        <div className="footer-departments">
          {departments.map(dept => (
            <a key={dept.eyebrow} href={dept.href} className="footer-dept-card">
              <span className="eyebrow">{dept.eyebrow}</span>
              <strong>{dept.label}</strong>
              <small>{dept.note}</small>
            </a>
          ))}
        </div>

        <div className="footer-strip">
          <nav className="footer-strip-nav" aria-label="Footer navigation">
            {quickLinks.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <nav className="footer-strip-social" aria-label="Social links">
            {socials.map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noreferrer">
                {label} ↗
              </a>
            ))}
          </nav>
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
