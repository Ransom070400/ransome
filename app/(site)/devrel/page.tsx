import type { Metadata } from "next";
import BentoHero from "../../sections/BentoHero";
import About from "../../sections/About";
import Speaking from "../../sections/Speaking";
import Projects from "../../sections/Projects";
import Gallery from "../../sections/Gallery";
import Watch from "../../sections/Watch";
import Contact from "../../sections/Contact";

export const metadata: Metadata = {
  title: "Ransom Eze — Developer Relations",
  description:
    "Ransom Eze on developer relations: talks, workshops, hackathons and 1000+ developers mentored across the 0G and Sui ecosystems.",
};

export default function Home() {
  return (
    <main>
      <BentoHero />
      <About />
      <Speaking />
      <Projects />
      <Gallery />
      <Watch />
      <Contact />
    </main>
  );
}
