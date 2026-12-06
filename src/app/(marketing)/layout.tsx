import {RouteReveals} from "@/components/RouteReveals";
import {BrandLockup} from "@/components/BrandLockup";
import { PageCurtain } from "@/components/PageCurtain";
import { Masthead } from "@/components/Masthead";
import type { ReactNode } from "react";
import { urls } from "@/data/launch";

const navigation = [
  ["How it works", "/how-it-works"],
  ["Clubs & partners", "/partners"],
  ["Plans & fees", "/how-it-works#plans"],
  ["Insights", "/insights"],
];
const menuLinks = navigation.map(([name, href]) => (
  <a key={href} href={href}>
    {name}
  </a>
));

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Masthead links={navigation} />
      <PageCurtain />
      <RouteReveals />

      <main id="content">{children}</main>
      <footer className="site-end">
        <div className="wrap">
          <div className="footer-links">
            <a href="/" className="logo" aria-label="PLYAZ home">
              <BrandLockup light />
            </a>
            <nav aria-label="Explore">
              {menuLinks}
              <a href={urls.campaigns}>Browse campaigns</a>
            </nav>
            <nav aria-label="Contact and community">
              <a href={urls.supportEmail}>Contact PLYAZ</a>
              <a href="https://community.plyaz.co.uk/">Community</a>
              <a href="https://www.instagram.com/plyaz_/">Instagram</a>
              <a href="https://www.linkedin.com/company/plyaz">LinkedIn</a>
              <a href="https://x.com/Plyaz_">X</a>
            </nav>
          </div>
          <div className="legal">
            <span>© {new Date().getFullYear()} PLYAZ</span>
            <a href="/legal/terms-of-service">Terms</a>
            <a href="/legal/privacy-policy">Privacy</a>
            <a href="/legal/cookie-policy">Cookies</a>
          </div>
        </div>
      </footer>
    </>
  );
}
