import React from "react";
import { TRANSLATIONS, TESTIMONIALS } from "../data";
import { Quote, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface TestimonialsProps {
  lang: "en" | "ur";
}

export default function Testimonials({ lang }: TestimonialsProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ur";

  return (
    <section 
      id="testimonials" 
      className="py-20 lg:py-28 bg-gradient-to-b from-white via-islamic-cream-100 to-islamic-cream-150 relative overflow-hidden"
    >
      {/* Decorative Blur Backings */}
      <div className="absolute left-1/4 top-1/4 w-[400px] h-[400px] bg-islamic-gold-400/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <div className="inline-block p-1.5 px-3.5 bg-islamic-green-800/10 text-islamic-green-800 rounded-full text-xs font-bold uppercase tracking-widest mb-3">
            {isRtl ? "تاثراتِ عوام" : "Public Feedback"}
          </div>
          <h3 className={`text-3xl md:text-4xl font-extrabold text-islamic-green-950 tracking-tight ${isRtl ? "font-urdu" : "font-display"}`}>
            {t.testimonialsTitle}
          </h3>
          <p className={`mt-3 text-stone-500 text-sm md:text-base ${isRtl ? "font-urdu text-lg" : "font-sans uppercase tracking-widest text-[11px] font-semibold text-islamic-green-700"}`}>
            {t.testimonialsSubtitle}
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-islamic-gold-500 to-transparent mt-4 rounded-full"></div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={test.id}
              whileHover={{ y: -5 }}
              className={`p-6 sm:p-8 bg-white/85 border border-stone-100 shadow-xl hover:shadow-2xl hover:border-islamic-gold-400/15 rounded-2xl relative transition-all duration-300 backdrop-blur flex flex-col justify-between ${isRtl ? "text-right items-end" : "text-left"}`}
            >
              {/* Quote Mark Decoration Overlay */}
              <div className={`absolute top-6 text-islamic-gold-400 opacity-25 pointer-events-none ${isRtl ? "left-6" : "right-6"}`}>
                <Quote className="w-10 h-10 transform scale-x-[-1]" />
              </div>

              {/* Stars rating mockup */}
              <div className={`flex items-center space-x-1 mb-5 text-amber-500 ${isRtl ? "flex-row-reverse space-x-reverse" : ""}`}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-sm">★</span>
                ))}
              </div>

              {/* Quote Content text block */}
              <p className={`text-stone-700 leading-relaxed text-sm md:text-base italic flex-grow ${isRtl ? "urdu-text" : "font-sans font-light"}`}>
                "{isRtl ? test.quoteUr : test.quoteEn}"
              </p>

              {/* User Informational block */}
              <div className={`mt-8 pt-5 border-t border-stone-100 flex items-center space-x-4 w-full ${isRtl ? "flex-row-reverse space-x-reverse" : ""}`}>
                {/* Avatar frame */}
                <div className="relative flex-shrink-0 w-12 h-12 rounded-full border border-islamic-gold-500/25 overflow-hidden bg-stone-100 shadow">
                  <img 
                    src={test.avatar} 
                    alt={isRtl ? test.nameUr : test.nameEn} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="overflow-hidden">
                  <h5 className={`font-bold text-islamic-green-950 truncate text-sm md:text-base ${isRtl ? "font-urdu text-lg leading-none mb-1 text-emerald-950" : "font-display"}`}>
                    {isRtl ? test.nameUr : test.nameEn}
                  </h5>
                  <p className="text-[10px] md:text-xs text-stone-500 truncate uppercase tracking-widest font-semibold mt-0.5 leading-none">
                    {isRtl ? test.roleUr : test.roleEn}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
