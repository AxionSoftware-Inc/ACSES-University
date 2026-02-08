import { Hero } from "../components/sections/Hero";
import { Services } from "../components/sections/Services";
import { Ecosystem } from "../components/sections/Ecosystem";
import { CTA } from "../components/sections/CTA";
import { Stats } from "../components/sections/Stats";
import { Faculty } from "../components/sections/Faculty";
import { News } from "../components/sections/News";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Stats />
      <Services />
      <Faculty />
      <News />
      <Ecosystem />
      <CTA />
    </main>
  );
}
