import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutAndMission from "./components/AboutAndMission";
import Programs from "./components/Programs";
import StatsCounter from "./components/StatsCounter";
import WhyDonate from "./components/WhyDonate";
import DonationSection from "./components/DonationSection";
import GallerySection from "./components/GallerySection";
import Testimonials from "./components/Testimonials";
import ContactAndFooter from "./components/ContactAndFooter";

export default function App() {
  const [lang, setLang] = useState<"en" | "ur">("ur");
  const isRtl = lang === "ur";

  return (
    <div 
      className="min-h-screen bg-islamic-cream-50 flex flex-col justify-between selection:bg-islamic-gold-400 selection:text-islamic-green-950"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* Structural Header bar */}
      <Header lang={lang} setLang={setLang} />

      {/* Main Single Page Content */}
      <main className="flex-grow">
        
        {/* Welcome Hero Banner with Dome illustration overlay */}
        <Hero lang={lang} />

        {/* Informational Profile & Vision Card Deck */}
        <AboutAndMission lang={lang} />

        {/* Dynamic educational Syllabus structure */}
        <Programs lang={lang} />

        {/* Real-time Counter Grid panel */}
        <StatsCounter lang={lang} />

        {/* Multi-tier emotional why-donate justification boards */}
        <WhyDonate lang={lang} />

        {/* Interactive Payment Gateway dashboard with scanned UPI mock limits */}
        <DonationSection lang={lang} />

        {/* Dynamic filtered photogallery layout with zoomed Lightbox modal overlays */}
        <GallerySection lang={lang} />

        {/* Patron's review ledger */}
        <Testimonials lang={lang} />

      </main>

      {/* Structured query forms, contacts and legal quote board footer */}
      <ContactAndFooter lang={lang} />
    </div>
  );
}
