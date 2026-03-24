import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Training } from "@/components/sections/Training";
import { Resume } from "@/components/sections/Resume";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { ScrollTimelineBatman } from "@/components/ui/ScrollTimelineBatman";
import { CautionTape } from "@/components/ui/CautionTape";
import { VerticalClock } from "@/components/ui/VerticalClock";

export default function Home() {
  return (
    <main className="bg-batman-black min-h-screen text-gray-200 selection:bg-batman-yellow selection:text-batman-black">
      <ScrollTimelineBatman />
      <VerticalClock />
      <Navbar />
      <Hero />
      <About />
      <CautionTape />
      <Skills />
      <Projects />
      <Training />
      <Resume />
      <Contact />
      <Footer />
    </main>
  );
}
