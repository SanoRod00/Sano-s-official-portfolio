import { SEO } from "@/components/SEO";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { Experience } from "@/sections/Experience";
import { Events } from "@/sections/Events";
import { Projects } from "@/sections/Projects";
import { Contact } from "@/sections/Contact";

export const Home = () => {
  return (
    <>
      <SEO path="/" />
      <Hero />
      <Projects />
      <Experience />
      <Events />
      <About />
      <Skills />
      <Contact />
    </>
  );
};
