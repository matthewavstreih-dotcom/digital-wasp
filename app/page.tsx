import { AutomationAuditSection } from "./components/AutomationAuditSection";
import { CaseStudiesSection } from "./components/CaseStudiesSection";
import { FeaturedSystemsSection } from "./components/FeaturedSystemsSection";
import { FooterSection } from "./components/FooterSection";
import { FoundersSection } from "./components/FoundersSection";
import { GrowthAnalyzer } from "./components/GrowthAnalyzer";
import { HeroSection } from "./components/HeroSection";
import { PainPointsSection } from "./components/PainPointsSection";
import { PricingSection } from "./components/PricingSection";
import { ProblemCards } from "./components/ProblemCards";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] text-zinc-100">
      <HeroSection />
      <AutomationAuditSection />
      <PainPointsSection />
      <ProblemCards />
      <CaseStudiesSection />
      <FeaturedSystemsSection />
      <GrowthAnalyzer />
      <PricingSection />
      <FoundersSection />
      <FooterSection />
    </main>
  );
}
