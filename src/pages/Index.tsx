import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import BusinessUnitsSection from "@/components/BusinessUnitsSection";
import SustainabilitySection from "@/components/SustainabilitySection";
import QualitySection from "@/components/QualitySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <BusinessUnitsSection />
      <SustainabilitySection />
      <QualitySection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
