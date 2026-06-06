import React from "react";
import { TRANSLATIONS } from "../data";
import { Check, Target, Eye, BookOpen, Clock, ShieldCheck, HeartPulse } from "lucide-react";
import { motion } from "motion/react";

interface AboutAndMissionProps {
  lang: "en" | "ur";
}

export default function AboutAndMission({ lang }: AboutAndMissionProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ur";

  const keyPoints = [
    { en: "Comprehensive Hifz Course of noble Quran", ur: "قرآن مجید کے حفظ و تجوید کا مربوط نظام" },
    { en: "Free accommodation, uniform, and books for needy students", ur: "غورباء کے لیے مفت کتب، لباس اور اقامتی سہولت" },
    { en: "Arabic language mastery & functional Urdu literature", ur: "عربی زبان کے ساتھ معیاری اردو ادب کا فروغ" },
    { en: "Moral values, character polishing & social empathy training", ur: "اخلاقِ حسنہ، عاجزی اور خدمتِ خلق کی عملی تربیت" },
    { en: "Safe academic building with pure drinking water & sanitations", ur: "بچوں کے لیے محفوظ اور پُرسکون ماحول اور طہارت کا انتظام" },
    { en: "Community services, counseling, and dynamic local panels", ur: "باہمی مشاورتی کمیٹی اور فلاحی و فیملی کونسلنگ خدمات" }
  ];

  return (
    <section 
      id="about" 
      className="py-20 lg:py-28 bg-gradient-to-b from-islamic-cream-50 via-islamic-cream-100 to-islamic-cream-150 relative overflow-hidden"
    >
      {/* Absolute decorative background shapes */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-islamic-gold-400/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-emerald-700/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* About Part */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${isRtl ? "direction-rtl" : ""}`}>
          
          {/* Collage & Graphics (LHS or RHS according to RTL direction) */}
          <div className={`lg:col-span-5 relative ${isRtl ? "lg:order-2" : "lg:order-1"}`}>
            <div className="relative group mx-auto max-w-md lg:max-w-none">
              
              {/* Premium Golden Glow Ring Behind Image */}
              <div className="absolute -inset-2 bg-gradient-to-r from-islamic-gold-500 to-emerald-800 rounded-2xl opacity-30 group-hover:opacity-40 filter blur-xl transition-all duration-500"></div>
              
              {/* Stacked Images styling */}
              <div className="relative bg-white p-3 rounded-2xl shadow-2xl border border-islamic-gold-500/20 transform group-hover:scale-[1.01] transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1590076215667-8afbf377f8bc?auto=format&fit=crop&w=600&q=80" 
                  alt="Madarsa Students studying together" 
                  className="rounded-xl w-full h-[320px] md:h-[380px] object-cover"
                />
                
                {/* Embedded floating card representing live stats */}
                <div className={`absolute bottom-6 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-islamic-gold-500/20 flex items-center space-x-3 ${isRtl ? "right-6 flex-row-reverse space-x-reverse text-right" : "left-6"}`}>
                  <div className="p-2.5 bg-islamic-green-800 text-white rounded-lg">
                    <BookOpen className="w-5 h-5 text-islamic-gold-300" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-islamic-green-950">100% Free Hostel</h4>
                    <p className="text-[10px] text-stone-600 font-semibold">{isRtl ? "غریب طلباء کے لیے مکمل خدمت" : "Dedicated to underprivileged families"}</p>
                  </div>
                </div>
              </div>

              {/* Backing decorative frames */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-dashed border-islamic-gold-500/30 rounded-2xl -z-10 pointer-events-none hidden sm:block"></div>
            </div>
          </div>

          {/* About Information text block */}
          <div className={`lg:col-span-7 flex flex-col ${isRtl ? "lg:order-1 text-right items-end" : "lg:order-2 text-left"}`}>
            
            {/* Tag */}
            <div className="inline-flex items-center space-x-1 px-3 py-1 bg-islamic-green-900/10 text-islamic-green-800 rounded-full text-xs font-bold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-islamic-gold-500"></span>
              <span className="uppercase tracking-widest">{isRtl ? "تعارفِ مدرسہ" : "Madarsa Overview"}</span>
            </div>

            <h3 className={`text-2xl sm:text-3xl md:text-4xl font-extrabold text-islamic-green-950 leading-tight ${isRtl ? "font-urdu" : "font-display"}`}>
              {t.aboutTitle}
            </h3>
            
            <p className={`mt-2 text-sm text-islamic-gold-600 font-bold tracking-wider ${isRtl ? "font-urdu text-base" : "font-sans uppercase"}`}>
              {t.aboutSubtitle}
            </p>

            <div className="mt-6 space-y-4 text-stone-700">
              <p className={`text-base md:text-lg leading-relaxed ${isRtl ? "urdu-text" : "font-sans font-light"}`}>
                {t.aboutPara1}
              </p>
              <p className={`text-base md:text-lg leading-relaxed ${isRtl ? "urdu-text" : "font-sans font-light"}`}>
                {t.aboutPara2}
              </p>
            </div>

            {/* List checklist points */}
            <div className={`mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full ${isRtl ? "direction-rtl" : ""}`}>
              {keyPoints.map((pt, i) => (
                <div 
                  key={i} 
                  className={`flex items-start space-x-2.5 ${isRtl ? "flex-row-reverse space-x-reverse" : ""}`}
                >
                  <div className="flex-shrink-0 mt-1 p-0.5 bg-emerald-100 text-emerald-800 rounded-full">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <span className={`text-sm text-stone-800 font-medium ${isRtl ? "font-urdu text-right text-base leading-relaxed" : "font-sans"}`}>
                    {isRtl ? pt.ur : pt.en}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Mission & Vision Section Part */}
        <div className="mt-20 lg:mt-28 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Mission Card */}
          <motion.div
            whileHover={{ y: -5 }}
            className={`p-8 lg:p-10 rounded-2xl bg-white border border-islamic-gold-500/15 shadow-xl hover:shadow-2xl hover:border-islamic-gold-500/30 transition-all duration-300 relative overflow-hidden group ${isRtl ? "text-right flex flex-col items-end" : "text-left"}`}
          >
            {/* Top-Right Decorative Corner Arch */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-islamic-gold-400/5 rounded-bl-full pointer-events-none group-hover:scale-105 transition-transform"></div>
            
            <div className="w-14 h-14 bg-gradient-to-br from-islamic-green-800 to-islamic-green-900 rounded-xl flex items-center justify-center text-white shadow-lg shadow-islamic-green-800/20 mb-6">
              <Target className="w-7 h-7 text-islamic-gold-300" />
            </div>

            <h4 className={`text-xl md:text-2xl font-bold text-islamic-green-950 ${isRtl ? "font-urdu" : "font-display"}`}>
              {t.missionTitle}
            </h4>
            
            <p className={`mt-4 text-stone-700 leading-relaxed text-sm md:text-base ${isRtl ? "urdu-text" : "font-sans"}`}>
              {t.missionDesc}
            </p>

            <div className="mt-6 flex items-center space-x-2">
              <span className="w-2.5 h-0.5 bg-islamic-gold-400"></span>
              <span className="text-[10px] md:text-xs text-islamic-gold-600 font-bold tracking-widest uppercase">{isRtl ? "اخلاص عمل" : "Serving with Sincerity"}</span>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            whileHover={{ y: -5 }}
            className={`p-8 lg:p-10 rounded-2xl bg-white border border-islamic-gold-500/15 shadow-xl hover:shadow-2xl hover:border-islamic-gold-500/30 transition-all duration-300 relative overflow-hidden group ${isRtl ? "text-right flex flex-col items-end" : "text-left"}`}
          >
            {/* Top-Right Decorative Corner Arch */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-islamic-gold-400/5 rounded-bl-full pointer-events-none group-hover:scale-105 transition-transform"></div>
            
            <div className="w-14 h-14 bg-gradient-to-br from-islamic-gold-500 to-amber-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-amber-500/20 mb-6">
              <Eye className="w-7 h-7 text-islamic-green-950" />
            </div>

            <h4 className={`text-xl md:text-2xl font-bold text-islamic-green-950 ${isRtl ? "font-urdu" : "font-display"}`}>
              {t.visionTitle}
            </h4>
            
            <p className={`mt-4 text-stone-700 leading-relaxed text-sm md:text-base ${isRtl ? "urdu-text" : "font-sans"}`}>
              {t.visionDesc}
            </p>

            <div className="mt-6 flex items-center space-x-2">
              <span className="w-2.5 h-0.5 bg-islamic-gold-400"></span>
              <span className="text-[10px] md:text-xs text-islamic-gold-600 font-bold tracking-widest uppercase">{isRtl ? "علم و آگہی" : "Shedding Spiritual Light"}</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
