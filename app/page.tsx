import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import VLSISection from "@/components/VLSISection";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import GithubActivity from "@/components/GithubActivity";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <VLSISection />
      <Experience />
      <Achievements />
      <GithubActivity />
      <Contact />
      <Footer />
    </main>
  );
}
