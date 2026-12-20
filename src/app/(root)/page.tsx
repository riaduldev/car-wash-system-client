import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import FeaturedServicesSection from "@/components/home/FeaturedServicesSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import BranchesSection from "@/components/home/BranchesSection";
import CtaSection from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <FeaturedServicesSection />
      <HowItWorksSection />
      <BranchesSection />
      <CtaSection />
    </main>
  );
}
