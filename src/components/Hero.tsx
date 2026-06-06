import React from "react";
import { TRANSLATIONS, ORG_DETAILS } from "../data";
import { Heart, MessageCircle, Phone, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  lang: "en" | "ur";
}

export default function Hero({ lang }: HeroProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ur";

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-islamic-green-950 text-white"
    >
      {/* Background Image with Deep Screen Overlays */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 transform scale-105 transition-transform duration-10000"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1920&q=80')` 
        }}
      />
      
      {/* Custom Islamic Pattern Overlay */}
      <div className="absolute inset-0 islamic-pattern opacity-40 mix-blend-overlay"></div>
      
      {/* Absolute Radial Gradient for focal point lighting */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-islamic-green-950/70 to-islamic-green-950"></div>
      
      {/* Floating Animated Geometric Star Shapes */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-islamic-gold-400/5 rounded-full filter blur-xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-emerald-500/10 rounded-full filter blur-2xl animate-pulse duration-5000"></div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center z-10 flex flex-col items-center">
        
        {/* Calligraphic Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="inline-block p-4 bg-islamic-green-900/60 border border-islamic-gold-500/30 rounded-full shadow-2xl glass-panel-dark backdrop-blur-md">
            {/* Elegant Calligraphy-styled Islamic design SVG */}
            <span className="text-3xl md:text-4xl text-islamic-gold-400 font-extrabold tracking-widest font-urdu">
              ﷽
            </span>
          </div>
        </motion.div>

        {/* Hero Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight max-w-4xl text-center ${isRtl ? "urdu-heading text-amber-100" : "font-display text-white"}`}
        >
          {t.heroTitle}
        </motion.h2>

        {/* Hero Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className={`mt-6 text-base sm:text-lg md:text-xl text-stone-200/90 max-w-3xl leading-relaxed text-center ${isRtl ? "urdu-text" : "font-sans font-light"}`}
        >
          {t.heroSubtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className={`mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 w-full sm:w-auto ${isRtl ? "flex-row-reverse" : ""}`}
        >
          {/* Donate Now Button */}
          <button
            onClick={() => handleScrollTo("donation")}
            className={`w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-islamic-gold-400 to-amber-500 hover:from-islamic-gold-300 hover:to-amber-400 text-islamic-green-950 font-bold text-base md:text-lg rounded-full shadow-xl hover:shadow-islamic-gold-500/30 transition-all duration-300 transform active:scale-95 cursor-pointer ${isRtl ? "flex-row-reverse space-x-reverse font-urdu" : ""}`}
          >
            <Heart className="w-5 h-5 fill-current" />
            <span>{t.heroDonateBtn}</span>
          </button>

          {/* Contact Us Button */}
          <button
            onClick={() => handleScrollTo("contact")}
            className={`w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 bg-islamic-green-900/40 hover:bg-islamic-green-900 border border-islamic-gold-500/30 text-stone-100 font-semibold text-base md:text-lg rounded-full glass-panel-dark transition transform active:scale-95 cursor-pointer ${isRtl ? "flex-row-reverse space-x-reverse font-urdu" : ""}`}
          >
            <Phone className="w-5 h-5 text-islamic-gold-400" />
            <span>{t.heroContactBtn}</span>
          </button>

          {/* WhatsApp Direct */}
          <a
            href={`https://wa.me/${ORG_DETAILS.whatsapp.replace(/[^0-9]/g, "")}?text=Assalamu%20Alaikum%20Darul%20Uloom%20Raza-E-Gous-E-Azam%20team,%20I%20would%20like%20to%20support%20the%20educational%20program.`}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base md:text-lg rounded-full shadow-lg transition-all transform active:scale-95 cursor-pointer ${isRtl ? "flex-row-reverse space-x-reverse font-urdu" : ""}`}
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>{t.heroWhatsappBtn}</span>
          </a>
        </motion.div>

        {/* Dynamic bottom badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className={`mt-16 flex items-center justify-center space-x-2 text-xs md:text-sm text-islamic-gold-300 font-semibold border-t border-white/10 pt-6 w-full max-w-xl ${isRtl ? "flex-row-reverse space-x-reverse" : ""}`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>
            {isRtl 
              ? "کرناٹک حکومت سے رجسٹرڈ سوسائٹی - رجسٹریشن نمبر: DRHR/SOR/892/2019-20" 
              : "Registered Charitable Trust | Karnataka Govt Reg No: DRHR/SOR/892/2019-20"}
          </span>
        </motion.div>

      </div>

      {/* Decorative Wave Divider at the bottom */}
      <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-islamic-cream-50 to-transparent z-10"></div>
    </section>
  );
}
