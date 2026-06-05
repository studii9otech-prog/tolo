import { ContactHero } from "@/components/ContactHero";
import { ContactChannels } from "@/components/ContactChannels";
import { VaultSection } from "@/components/VaultSection";
import { LaunchSection } from "@/components/LaunchSection";
import { ContactOnboardingFAQ } from "@/components/ContactOnboardingFAQ";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black w-full overflow-x-clip relative pt-16">
      <ContactHero />
      <ContactChannels />
      <VaultSection />
      <LaunchSection />
      <ContactOnboardingFAQ />
    </main>
  );
}
