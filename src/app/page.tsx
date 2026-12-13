import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import GithubActivity from "@/components/sections/GithubActivity";
import TechMarquee from "@/components/ui/TechMarquee";

export default function Home() {
  return (
    <main>
      <Hero />
      <TechMarquee />
      <About />
      <Skills />
      <Projects />
      <GithubActivity />
      <Certifications />
      <Contact />
    </main>
  );
}