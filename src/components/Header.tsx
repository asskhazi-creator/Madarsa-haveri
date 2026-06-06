import React, { useState } from "react";
import { TRANSLATIONS, ORG_DETAILS } from "../data";
import { Menu, X, Globe, Heart, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  lang: "en" | "ur";
  setLang: (lang: "en" | "ur") => void;
}

export default function Header({ lang, setLang }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ur";

  const navItems = [
    { label: t.navHome, id: "home" },
    { label: t.navAbout, id: "about" },
    { label: t.navPrograms, id: "programs" },
    { label: t.navWhyDonate, id: "why-donate" },
    { label: t.navGallery, id: "gallery" },
    { label: t.navContact, id: "contact" }
  ];

  const toggleLanguage = () => {
    setLang(lang === "en" ? "ur" : "en");
    setMobileMenuOpen(false);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-islamic-green-950/95 border-b border-islamic-gold-500/20 shadow-lg text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Title Block */}
          <div 
            onClick={() => scrollToSection("home")}
            className={`flex items-center space-x-3 cursor-pointer group ${isRtl ? "flex-row-reverse space-x-reverse" : "flex-row"}`}
          >
            <div className="relative w-12 h-12 bg-gradient-to-br from-islamic-gold-400 to-islamic-gold-600 rounded-full flex items-center justify-center shadow-md shadow-black/30 group-hover:scale-105 transition-transform duration-300">
              {/* Elegant golden dome emblem vector */}
              <svg 
                className="w-7 h-7 text-islamic-green-950" 
                viewBox="0 0 24 24" 
                fill="currentColor"
              >
                <path d="M12,2A10,10,0,0,0,2,12a1,1,0,0,0,1,1H5v3a1,1,0,0,0,1,1h4v4h4V17h4a1,1,0,0,0,1-1V13h2a1,1,0,0,0,1-1A10,10,0,0,0,12,2M12,4.15C13.88,6.2,17.22,8.12,19.74,9.1H4.26C6.78,8.12,10.12,6.2,12,4.15M18,15H6V11H18Z" />
              </svg>
              <div className="absolute -inset-0.5 rounded-full border border-white/20 animate-pulse"></div>
            </div>
            
            <div className={isRtl ? "text-right" : "text-left"}>
              <h1 className={`text-base md:text-lg font-bold tracking-tight text-islamic-gold-300 transition-colors duration-200 group-hover:text-white ${isRtl ? "font-urdu" : "font-display"}`}>
                {isRtl ? ORG_DETAILS.nameUr : ORG_DETAILS.nameEn}
              </h1>
              <p className="text-[10px] md:text-xs text-stone-300/80 uppercase tracking-widest leading-none mt-0.5 font-mono">
                {t.regNoLabel}: {ORG_DETAILS.regNo}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className={`hidden lg:flex items-center space-x-1 ${isRtl ? "flex-row-reverse space-x-reverse" : ""}`}>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-2 text-sm font-medium transition-all duration-200 text-stone-200 hover:text-islamic-gold-300 rounded focus:outline-none focus:ring-1 focus:ring-islamic-gold-400/50 ${isRtl ? "font-urdu text-base" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action buttons (Bilingual Selector & Charity CTA) */}
          <div className={`hidden lg:flex items-center space-x-3 ${isRtl ? "flex-row-reverse space-x-reverse" : ""}`}>
            {/* Language Switcher */}
            <button
              id="langToggleBtn"
              onClick={toggleLanguage}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-islamic-green-900 border border-islamic-gold-500/30 hover:border-islamic-gold-400 text-stone-200 hover:text-white transition-all text-sm font-medium ${isRtl ? "flex-row-reverse space-x-reverse font-urdu" : ""}`}
            >
              <Globe className="w-4 h-4 text-islamic-gold-400" />
              <span>{t.langLabel}</span>
            </button>

            {/* Sticky Donate Button */}
            <button
              onClick={() => scrollToSection("donation")}
              className={`relative overflow-hidden flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-islamic-gold-500 to-amber-600 hover:from-islamic-gold-400 hover:to-amber-500 text-islamic-green-950 font-bold rounded-full shadow-lg hover:shadow-islamic-gold-500/20 active:scale-95 transition-all duration-300 cursor-pointer ${isRtl ? "flex-row-reverse space-x-reverse font-urdu" : ""}`}
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>{t.navDonation}</span>
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/40 opacity-40 group-hover:animate-shine"></div>
            </button>
          </div>

          {/* Mobile Menu Toggles */}
          <div className="flex items-center space-x-3 lg:hidden">
            {/* Lang for mobile always visible for accessibility */}
            <button
              onClick={toggleLanguage}
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-full bg-islamic-green-900 border border-islamic-gold-500/30 text-stone-200 text-xs font-semibold`}
            >
              <Globe className="w-3.5 h-3.5 text-islamic-gold-400 mr-0.5" />
              <span>{t.langLabel}</span>
            </button>

            <button
              id="mobileMenuToggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-200 hover:text-white hover:bg-islamic-green-900/60 rounded-full focus:outline-none transition"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-islamic-green-950 border-t border-islamic-gold-500/10 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left py-3 px-4 text-base font-semibold text-stone-200 hover:text-islamic-gold-300 hover:bg-islamic-green-900/50 rounded-lg transition ${isRtl ? "text-right font-urdu" : ""}`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="pt-4 border-t border-islamic-gold-500/10 flex flex-col space-y-3">
                <button
                  onClick={() => scrollToSection("donation")}
                  className={`w-full py-3 bg-gradient-to-r from-islamic-gold-500 to-amber-600 hover:from-islamic-gold-400 text-islamic-green-950 font-extrabold rounded-lg shadow flex items-center justify-center space-x-2 ${isRtl ? "flex-row-reverse space-x-reverse font-urdu" : ""}`}
                >
                  <Heart className="w-5 h-5 fill-current" />
                  <span>{t.navDonation}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
