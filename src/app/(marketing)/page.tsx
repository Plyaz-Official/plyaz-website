import Hero from "@/components/home/Hero";
import ProductWalkthrough from "@/components/home/ProductWalkthrough";
import Floodlight from "@/components/home/Floodlight";
import { HomeMotion } from "@/components/home/HomeMotion";
import { MatchClock } from "@/components/home/MatchClock";
import { SaturdayStory } from "@/components/scenes/SaturdayStory";
import { Costs } from "@/components/launch/Costs";
import MatchdayBridge from "@/components/home/MatchdayBridge";
import "@/components/home/home.css";
export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <div aria-hidden="true" className="plyaz-grid">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <MatchClock />
      <Hero />
      <SaturdayStory />
      <ProductWalkthrough />
      <Costs />
      <MatchdayBridge />
      <Floodlight />
      <HomeMotion />
    </>
  );
}
