import React from "react";
import { TRANSLATIONS, WHY_DONATE_ITEMS } from "../data";
import { Users, BookOpen, FileText, Award, Home, Sparkles, Heart } from "lucide-react";
import { motion } from "motion/react";

interface WhyDonateProps {
  lang: "en" | "ur";
}

const iconMap: { [key: string]: React.ComponentType<any> } = {
  Users: Users,
  BookOpen: BookOpen,
  FileText: FileText,
  Award: Award,
  Home: Home,
  Sparkles: Sparkles
};

export default function WhyDonate({ lang }: WhyDonateProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ur";

  return (
    <section 
      id="why-donate" 
      className="py-20 lg:py-28 bg-gradient-to-b from-islamic-cream-150 via-islamic-cream-100 to-islamic-cream-50 relative overflow-hidden"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 islamic-pattern-light opacity-50 mix-blend-overlay pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Dual Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Donation Appeal Block */}
          <div className={`lg:col-span-4 flex flex-col justify-start sticky top-24 ${isRtl ? "text-right items-end" : "text-left"}`}>
            
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-500/10 text-amber-700 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
              <Heart className="w-3.5 h-3.5 text-amber-600 fill-current" />
              <span>{isRtl ? "صدقہ جاریہ" : "Eternal Charity"}</span>
            </div>

            <h3 className={`text-3xl md:text-4xl font-extrabold text-islamic-green-950 tracking-tight leading-tight ${isRtl ? "font-urdu" : "font-display"}`}>
              {t.whyDonateTitle}
            </h3>

            <p className={`mt-3 text-stone-500 font-bold tracking-wider text-xs md:text-sm uppercase ${isRtl ? "font-urdu text-base text-stone-600" : ""}`}>
              {t.whyDonateSubtitle}
            </p>

            <p className={`mt-6 text-stone-700 leading-relaxed text-base md:text-lg ${isRtl ? "urdu-text" : "font-sans font-light"}`}>
              {t.whyDonatePara}
            </p>

            {/* Quote of Hadith card */}
            <div className={`mt-8 p-5 bg-white border border-islamic-gold-500/10 rounded-xl shadow-md ${isRtl ? "border-r-4 border-r-islamic-gold-400" : "border-l-4 border-l-islamic-gold-400"}`}>
              <p className={`text-stone-700 italic leading-relaxed text-sm md:text-base ${isRtl ? "font-urdu text-right" : "font-display"}`}>
                {isRtl 
                  ? "حضور اکرم ﷺ نے ارشاد فرمایا: جب انسان فوت ہو جاتا ہے تو اس کے اعمال کا سلسلہ بند ہو جاتا ہے سوائے تین چیزوں کے: صدقہ جاریہ، نفع بخش علم، یا صالح اولاد جو دعا کرے۔" 
                  : "\"When a man dies, his deeds come to an end except for three things: Sadaqah Jariyah (ceaseless charity), a knowledge which is beneficial, or a virtuous descendant who prays for him.\""}
              </p>
              <div className={`mt-3 text-right text-xs font-semibold text-islamic-gold-600 tracking-wider ${isRtl ? "text-left" : ""}`}>
                — Sahih Muslim
              </div>
            </div>

          </div>

          {/* Grid of benefits/avenues on the right */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {WHY_DONATE_ITEMS.map((item) => {
              const IconComp = iconMap[item.icon] || Sparkles;
              return (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  className={`p-6 md:p-8 bg-white/70 border border-white hover:border-islamic-gold-500/15 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 backdrop-blur-sm relative group flex flex-col justify-between ${isRtl ? "text-right items-end" : "text-left"}`}
                >
                  <div>
                    {/* Icon Base */}
                    <div className="w-12 h-12 rounded-xl bg-islamic-green-950/10 text-islamic-green-900 flex items-center justify-center p-2.5 mb-5 transition-colors group-hover:bg-islamic-green-800 group-hover:text-white">
                      <IconComp className="w-6 h-6 text-islamic-gold-500 group-hover:text-islamic-gold-300" />
                    </div>

                    <h4 className={`text-lg md:text-xl font-bold text-islamic-green-950 ${isRtl ? "font-urdu text-xl" : "font-display"}`}>
                      {isRtl ? item.titleUr : item.titleEn}
                    </h4>

                    <p className={`mt-3 text-stone-600 text-sm md:text-base leading-relaxed ${isRtl ? "urdu-text" : "font-sans font-light"}`}>
                      {isRtl ? item.descUr : item.descEn}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center space-x-1.5 text-xs font-bold text-emerald-700/80 uppercase tracking-widest">
                    <span>Sadaqah Opportunity</span>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
