import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import ReleaseContext from "@/components/home/ReleaseContext";
import FieldNotes from "@/components/home/FieldNotes";
import Floodlight from "@/components/home/Floodlight";
import { HomeMotion } from "@/components/home/HomeMotion";
import { SaturdayStory } from "@/components/scenes/SaturdayStory";
import { Roles } from "@/components/launch/Roles";
import { Costs } from "@/components/launch/Costs";
import "@/components/home/home.css";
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
      <Hero />
      <SaturdayStory />
      <Roles />
      <HowItWorks />
      <Costs />
      <ReleaseContext />
      <FieldNotes />
      <Floodlight />
      <HomeMotion />
    </>
  );
}
