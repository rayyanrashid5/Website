import { StartupScreen } from "@/components/startup-screen";
import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { SampleWorkSection } from "@/components/sample-work-section";
import { ServicesSection } from "@/components/services-section";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";
import { CustomCursor } from "@/components/custom-cursor";

export function PortfolioPage() {
  return (
    <>
      <CustomCursor />
      <StartupScreen />
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <SampleWorkSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
