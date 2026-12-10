import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { TrustMetricsBar } from "@/components/TrustMetricsBar";
import { ServicesSection } from "@/components/ServicesSection";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { QuoteWizard } from "@/components/QuoteWizard";
import { AboutSection } from "@/components/AboutSection";
import { ZoneSection } from "@/components/ZoneSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { FloatingContactDock } from "@/components/FloatingContactDock";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-plaster text-anthracite">
      <Header />

      <main id="main-content">
        <HeroSection />
        <TrustMetricsBar />
        <ServicesSection />
        <BeforeAfterSlider />
        <ProjectsGallery />
        <QuoteWizard />
        <AboutSection />
        <ZoneSection />
        <FaqSection />
      </main>

      <Footer />
      <FloatingContactDock />
    </div>
  );
}
