import { brand } from "../constants/brand";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { LandingShell } from "../components/layout/LandingShell";
import { MobileCTA } from "../components/layout/MobileCTA";
import { BenefitsSection } from "../components/landing/BenefitsSection";
import { CareNetworkSection } from "../components/landing/CareNetworkSection";
import { CTASection } from "../components/landing/CTASection";
import { FAQSection } from "../components/landing/FAQSection";
import { ForWhomSection } from "../components/landing/ForWhomSection";
import { HeroSection } from "../components/landing/HeroSection";
import { HowItWorksSection } from "../components/landing/HowItWorksSection";
import { InsightsSection } from "../components/landing/InsightsSection";
import { ProblemSection } from "../components/landing/ProblemSection";
import { SolutionSection } from "../components/landing/SolutionSection";
import { WearableSection } from "../components/landing/WearableSection";

export default function HomePage() {
  const ctaLabel = brand.ctaLabel;

  return (
    <LandingShell>
      <Header ctaLabel={ctaLabel} />
      <HeroSection ctaLabel={ctaLabel} />
      <ProblemSection />
      {/* <SolutionSection /> */}
      <HowItWorksSection />
      <BenefitsSection />
      <ForWhomSection />
      <InsightsSection />
      <WearableSection />
      <CareNetworkSection />
      <CTASection ctaLabel={ctaLabel} />
      <FAQSection />
      <Footer />
      <MobileCTA ctaLabel={ctaLabel} />
    </LandingShell>
  );
}
