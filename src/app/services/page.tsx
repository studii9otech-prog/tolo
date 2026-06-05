import { ServicesHero } from "@/components/ServicesHero";
import { ServicesSection } from "@/components/ServicesSection";
import { ServicesProcess } from "@/components/ServicesProcess";
import { ServicesEstimator } from "@/components/ServicesEstimator";
import { ServicesFAQ } from "@/components/ServicesFAQ";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#050505] w-full overflow-x-clip relative">
      <ServicesHero />
      <ServicesSection />
      <ServicesProcess />
      <ServicesEstimator />
      <ServicesFAQ />
    </main>
  );
}
