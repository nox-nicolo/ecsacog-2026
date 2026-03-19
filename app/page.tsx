import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProgramSection from "@/components/sections/ProgramSection";
import ThemesSection from "@/components/sections/ThemesSection";
import SpeakersSection from "@/components/sections/SpeakersSection";
import GraduandsSection from "@/components/sections/GraduandsSection";
import VenueSection from "@/components/sections/VenueSection";
import RegistrationSection from "@/components/sections/RegistrationSection";
import PartnersSection from "@/components/sections/PartnersSection";
import FaqSection from "@/components/sections/FaqSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProgramSection />
        <ThemesSection />
        <SpeakersSection />
        <GraduandsSection />
        <VenueSection />
        <RegistrationSection />
        <PartnersSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
