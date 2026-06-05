import { WorkHero } from "@/components/WorkHero";
import { WorkShowcase } from "@/components/WorkShowcase";
import { WorkTechRadar } from "@/components/WorkTechRadar";
import { WorkGrid } from "@/components/WorkGrid";
import { WorkReviews } from "@/components/WorkReviews";
import { MobileShowcaseSection } from "@/components/MobileShowcaseSection";

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-black w-full overflow-x-clip relative">
      <WorkHero />
      <WorkShowcase />
      <WorkTechRadar />
      <WorkGrid />
      <WorkReviews />
      <div className="relative border-t border-white/5 bg-black">
        <MobileShowcaseSection />
      </div>
    </main>
  );
}
