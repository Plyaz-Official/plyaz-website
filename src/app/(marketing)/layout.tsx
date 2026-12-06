import type { ReactNode } from "react";
import { FinalFrame } from "@/components/FinalFrame";
import { Masthead } from "@/components/Masthead";
import { PageCurtain } from "@/components/PageCurtain";
import { RouteReveals } from "@/components/RouteReveals";

const navigation = [
  ["How it works", "/how-it-works"],
  ["Clubs & partners", "/partners"],
  ["Plans & fees", "/how-it-works#plans"],
  ["Insights", "/insights"],
];

export default function MarketingLayout({children}: {children: ReactNode}) {
  return <>
    <a className="skip" href="#content">Skip to content</a>
    <Masthead links={navigation} />
    <PageCurtain />
    <RouteReveals />
    <main id="content">{children}</main>
    <FinalFrame />
  </>;
}
