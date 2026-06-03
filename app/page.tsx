import { FeaturedExplorers } from "@/components/FeaturedExplorers";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LearningPaths } from "@/components/LearningPaths";
import { Navbar } from "@/components/Navbar";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { ResearchNotes } from "@/components/ResearchNotes";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090b10] text-white">
      <Navbar />
      <Hero />
      <FeaturedExplorers />
      <LearningPaths />
      <ResearchNotes />
      <OpenSourceSection />
      <Footer />
    </main>
  );
}
