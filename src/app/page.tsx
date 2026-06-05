import { HeroSection } from "@/components/HeroSection";
import { HomeScrollText } from "@/components/HomeScrollText";
import { HomeCapabilities } from "@/components/HomeCapabilities";
import { HomePerformanceConsole } from "@/components/HomePerformanceConsole";
import { HomeMethodology } from "@/components/HomeMethodology";
import { HomeTrustQA } from "@/components/HomeTrustQA";
import { HomeCTAPanel } from "@/components/HomeCTAPanel";

export default function Home() {
  return (
    <main className="min-h-screen bg-black w-full overflow-x-clip relative">
      <HeroSection />
      <HomeScrollText />
      <HomeCapabilities />
      <HomePerformanceConsole />
      <HomeMethodology />
      <HomeTrustQA />
      <HomeCTAPanel />
    </main>
  );
}
