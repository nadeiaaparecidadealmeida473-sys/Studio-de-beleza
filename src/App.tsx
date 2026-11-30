import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { BookingBannerSection } from './components/BookingBannerSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBF8] text-[#2E2018] overflow-x-hidden">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ReviewsSection />
        <ServicesSection />
        <GallerySection />
        <DifferentialsSection />
        <BookingBannerSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
