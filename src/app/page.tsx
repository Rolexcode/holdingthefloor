import FloorCrackIntro from "@/components/FloorCrackIntro";
import Hero from "@/components/sections/Hero";
import TheNoise from "@/components/sections/TheNoise";
import GoingLow from "@/components/sections/GoingLow";
import StoredEnergy from "@/components/sections/StoredEnergy";
import TheResolve from "@/components/sections/TheResolve";
import FloorToMoon from "@/components/sections/FloorToMoon";
import FloorGang from "@/components/sections/FloorGang";

export default function Home() {
  return (
    <main>
      <FloorCrackIntro />
      <Hero />
      <TheNoise />
      <GoingLow />
      <StoredEnergy />
      <TheResolve />
      <FloorToMoon />
      <FloorGang />
    </main>
  );
}
