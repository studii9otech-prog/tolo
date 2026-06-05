import { AboutSection } from "@/components/AboutSection";
import { AboutStats } from "@/components/AboutStats";
import { ProcessSection } from "@/components/ProcessSection";
import { AboutTeam } from "@/components/AboutTeam";
import { AboutFAQ } from "@/components/AboutFAQ";
import { AboutCTA } from "@/components/AboutCTA";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black w-full overflow-x-clip relative pt-16">
      <AboutSection />
      <AboutStats />
      <ProcessSection />
      <AboutTeam />
      <AboutFAQ />
      <AboutCTA />
    </main>
  );
}
