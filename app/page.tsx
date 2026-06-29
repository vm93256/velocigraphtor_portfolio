import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Approach from "@/components/Approach";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

export default function Page() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <Projects />
      <Services />
      <About />
      <Approach />
      <Testimonials />
      <Contact />
    </>
  );
}
