import React from "react";
import { TRANSLATIONS, PROGRAMS } from "../data";
import { BookOpen, Award, FileText, Languages, Compass, HeartHandshake } from "lucide-react";
import { motion } from "motion/react";

interface ProgramsProps {
  lang: "en" | "ur";
}

// Icon dictionary map
const iconMap: { [key: string]: React.ComponentType<any> } = {
  BookOpen: BookOpen,
  Award: Award,
  FileText: FileText,
  Languages: Languages,
  Compass: Compass,
  HeartHandshake: HeartHandshake
};

export default function Programs({ lang }: ProgramsProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ur";

  return (
    <section 
      id="programs" 
      className="py-20 lg:py-28 bg-white relative overflow-hidden"
    >
      {/* Absolute decorative star geometries */}
      <div className="absolute left-10 top-10 w-40 h-40 bg-islamic-cream-200 rounded-full opacity-60 filter blur-3xl pointer-events-none"></div>
      <div className="absolute right-10 bottom-10 w-40 h-40 bg-islamic-cream-200 rounded-full opacity-60 filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <div className="inline-block p-1.5 px-3.5 bg-islamic-gold-500/10 text-islamic-gold-600 rounded-full text-xs font-bold uppercase tracking-widest mb-3">
            {isRtl ? "تعلیمی شعبے" : "Courses Syllabus"}
          </div>
          <h3 className={`text-3xl md:text-4xl font-extrabold text-islamic-green-950 tracking-tight ${isRtl ? "font-urdu" : "font-display"}`}>
            {t.programsTitle}
          </h3>
          <p className={`mt-3 text-stone-500 text-sm md:text-base ${isRtl ? "font-urdu text-lg" : "font-sans uppercase tracking-widest text-[11px] font-semibold text-islamic-green-700"}`}>
            {t.programsSubtitle}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-islamic-gold-500 to-transparent mt-5 rounded-full"></div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {PROGRAMS.map((prog, idx) => {
            const IconComponent = iconMap[prog.icon] || BookOpen;
            return (
              <motion.div
                key={prog.id}
                whileHover={{ y: -6 }}
                className={`flex flex-col rounded-2xl bg-white border border-stone-100 shadow-xl shadow-stone-100/60 hover:shadow-2xl hover:border-islamic-gold-500/30 overflow-hidden group transition-all duration-300 ${isRtl ? "text-right" : "text-left"}`}
              >
                
                {/* Program Card Head Image */}
                <div className="relative h-48 overflow-hidden bg-stone-100">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <img 
                    src={prog.image} 
                    alt={isRtl ? prog.titleUr : prog.titleEn}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating Icon badge */}
                  <div className={`absolute top-4 p-3 bg-gradient-to-br from-islamic-green-800 to-islamic-green-950 border border-islamic-gold-500/30 text-white rounded-xl shadow-lg z-20 ${isRtl ? "right-4" : "left-4"}`}>
                    <IconComponent className="w-5 h-5 text-islamic-gold-300" />
                  </div>
                </div>

                {/* Card Content body */}
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className={`text-xl font-bold text-islamic-green-950 transition-colors group-hover:text-islamic-green-900 ${isRtl ? "font-urdu text-2xl leading-normal" : "font-display"}`}>
                      {isRtl ? prog.titleUr : prog.titleEn}
                    </h4>
                    
                    <p className={`mt-3 text-stone-600 text-sm md:text-base leading-relaxed ${isRtl ? "urdu-text" : "font-sans font-light"}`}>
                      {isRtl ? prog.descUr : prog.descEn}
                    </p>
                  </div>

                  {/* Micro link badge */}
                  <div className={`mt-6 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-islamic-gold-600 font-bold uppercase tracking-widest ${isRtl ? "flex-row-reverse" : ""}`}>
                    <span>{isRtl ? "بغیر کسی فیس کے" : "100% Free Tuition"}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
