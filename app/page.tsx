import Navbar from "@/components/layout/navbar";
import HeroSection from "@/components/features/hero/hero-section";
import BusySection from "@/components/features/busy/busy-section";
import OfferSection from "@/components/features/offer/offer-section";
import TradeSection from "@/components/features/trade/trade-section";
import WorksSection from "@/components/features/works/works-section";
import CTABannerSection from "@/components/features/cta-banner/cta-banner-section";
import TestimonialsSection from "@/components/features/testimonials/testimonials-section";
import FAQSection from "@/components/features/faq/faq-section";
import FooterSection from "@/components/features/footer/footer-section";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-white relative">
      <Navbar />
      <HeroSection />
      <OfferSection />
      <TradeSection />
      <BusySection />
      <WorksSection />
      <TestimonialsSection />
      <FAQSection />
      <CTABannerSection />
      <FooterSection />
    </main>
  );
}



