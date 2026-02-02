import Header from "@/components/header";
import Footer from "@/components/footer";
import HeroSection from "@/components/sections/hero-section";
import FeaturesSection from "@/components/sections/features-section";
import ServicesSection from "@/components/sections/services-section";
import PortfolioSection from "@/components/sections/portfolio-section";
import CertificationsSection from "@/components/sections/certifications-section";
import OpportunitiesSection from "@/components/sections/opportunities-section";
import FaqSection from "@/components/sections/faq-section";
import NewsletterSection from "@/components/sections/newsletter-section";
import CtaSection from "@/components/sections/cta-section";
import FormationsSection from "@/components/formations/FormationsSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <ServicesSection />
        <FormationsSection />
        <OpportunitiesSection />
        <CertificationsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
