import React, { useEffect, useState, useRef } from "react";
import { TRANSLATIONS, STATS } from "../data";
import { GraduationCap, UserCheck, BookmarkCheck, Heart } from "lucide-react";

interface StatsCounterProps {
  lang: "en" | "ur";
}

const iconMap: { [key: string]: React.ComponentType<any> } = {
  GraduationCap: GraduationCap,
  UserCheck: UserCheck,
  BookmarkCheck: BookmarkCheck,
  Heart: Heart
};

function SingleCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    
    let start = 0;
    const duration = 1500; // ms duration of ticks
    const increment = Math.ceil(target / (duration / 16)); // ~60fps
    
    let timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [hasStarted, target]);

  return (
    <div ref={elementRef} className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-none tracking-tight">
      {val.toLocaleString("en-IN")}{suffix}
    </div>
  );
}

export default function StatsCounter({ lang }: StatsCounterProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ur";

  return (
    <section className="relative py-14 bg-gradient-to-r from-islamic-green-950 via-islamic-green-900 to-islamic-green-950 text-white overflow-hidden border-y border-islamic-gold-400/20">
      {/* Decorative lattice pattern layer */}
      <div className="absolute inset-0 islamic-pattern opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
          {STATS.map((stat) => {
            const IconComp = iconMap[stat.icon] || Heart;
            return (
              <div 
                key={stat.id} 
                className="flex flex-col items-center p-4 rounded-2xl bg-white/5 border border-white/5 shadow-inner backdrop-blur"
              >
                {/* Counter Icon */}
                <div className="mb-4 p-3 bg-gradient-to-br from-islamic-gold-500 to-amber-600 rounded-xl text-islamic-green-950 shadow-md">
                  <IconComp className="w-6 h-6 stroke-[2.5]" />
                </div>

                {/* Simulated Tick effect */}
                <SingleCounter target={stat.value} suffix="+" />

                {/* Subtitle label */}
                <p className={`mt-2.5 text-xs sm:text-sm font-semibold text-stone-200 uppercase tracking-widest leading-relaxed ${isRtl ? "font-urdu text-base" : "font-sans font-medium"}`}>
                  {isRtl ? stat.labelUr : stat.labelEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
