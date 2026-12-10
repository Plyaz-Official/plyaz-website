import type { ReactNode } from "react";
import { FinalFrame } from "@/components/FinalFrame";
import { MagneticCursor } from "@/components/MagneticCursor";
import { Masthead } from "@/components/Masthead";
import { PageCurtain } from "@/components/PageCurtain";
import { RouteReveals } from "@/components/RouteReveals";
import { SmoothScroll } from "@/components/SmoothScroll";

const navigation = [
  ["How it works", "/how-it-works"],
  ["Clubs & partners", "/partners"],
  ["Plans & fees", "/plans-and-fees"],
  ["Insights", "/insights"],
];

export default function MarketingLayout({children}: {children: ReactNode}) {
  return <>
    <a className="skip" href="#content">Skip to content</a>
    <SmoothScroll />
    <MagneticCursor />
    <Masthead links={navigation} />
    <PageCurtain />
    <RouteReveals />
    <main id="content">{children}</main>
    <FinalFrame />
  </>;
}
