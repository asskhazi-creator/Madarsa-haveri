import React, { useState } from "react";
import { TRANSLATIONS, GALLERY } from "../data";
import { X, Search, Image, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GallerySectionProps {
  lang: "en" | "ur";
}

export default function GallerySection({ lang }: GallerySectionProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ur";

  // Category State
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Lightbox Detail Modal State
  const [zoomImg, setZoomImg] = useState<string | null>(null);

  // Dynamic lists of categories based on language selection
  const categories = isRtl 
    ? ["سبھی", "تعلیم", "کتب خانہ", "روحانی"] 
    : ["All", "Education", "Library", "Spiritual"];

  const getFilteredItems = () => {
    if (selectedCategory === "All" || selectedCategory === "سبھی") {
      return GALLERY;
    }
    return GALLERY.filter((item) => {
      if (isRtl) {
        return item.categoryUr === selectedCategory;
      } else {
        return item.categoryEn === selectedCategory;
      }
    });
  };

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
  };

  const currentItems = getFilteredItems();

  return (
    <section 
      id="gallery" 
      className="py-20 lg:py-28 bg-white relative overflow-hidden"
    >
      {/* Absolute decorative backings */}
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-islamic-cream-150 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center">
          <div className="inline-block p-1.5 px-3.5 bg-islamic-green-800/10 text-islamic-green-800 rounded-full text-xs font-bold uppercase tracking-widest mb-3">
            {isRtl ? "نظارہ دارالعلوم" : "Visual Chronicles"}
          </div>
          <h3 className={`text-3xl md:text-4xl font-extrabold text-islamic-green-950 tracking-tight ${isRtl ? "font-urdu" : "font-display"}`}>
            {t.galleryTitle}
          </h3>
          <p className={`mt-3 text-stone-500 text-sm md:text-base ${isRtl ? "font-urdu text-lg" : "font-sans uppercase tracking-widest text-[11px] font-semibold text-islamic-green-700"}`}>
            {t.gallerySubtitle}
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-islamic-gold-500 to-transparent mt-4 rounded-full"></div>
        </div>

        {/* Categories Tab selector bar */}
        <div className={`flex flex-wrap items-center justify-center gap-2 mb-10 ${isRtl ? "flex-row-reverse" : ""}`}>
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-bold tracking-wide border transition-all duration-300 cursor-pointer ${
                  isActive 
                    ? "bg-islamic-green-850 border-islamic-green-800 text-white shadow-md shadow-islamic-green-950/15" 
                    : "bg-islamic-cream-50 border-stone-100 text-stone-600 hover:text-islamic-green-950 hover:bg-stone-50"
                } ${isRtl ? "font-urdu" : ""}`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Dynamic Images Grid layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {currentItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => setZoomImg(item.url)}
                className="relative group h-64 overflow-hidden rounded-2xl shadow-lg border border-stone-150 cursor-zoom-in"
              >
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-islamic-green-950/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 flex flex-col justify-end p-5">
                  <span className={`text-[10px] text-islamic-gold-300 font-extrabold uppercase tracking-widest ${isRtl ? "font-urdu text-right text-xs" : ""}`}>
                    {isRtl ? item.categoryUr : item.categoryEn}
                  </span>
                  
                  <h5 className={`text-white font-bold leading-tight mt-1 text-base ${isRtl ? "font-urdu text-right text-lg" : "font-display"}`}>
                    {isRtl ? item.titleUr : item.titleEn}
                  </h5>

                  <div className={`mt-3 flex items-center text-stone-200 text-xs font-semibold ${isRtl ? "justify-start flex-row-reverse" : "justify-between"}`}>
                    <span className="flex items-center gap-1">
                      <Search className="w-3.5 h-3.5 text-islamic-gold-400" />
                      {isRtl ? "بڑا کر کے دیکھیں" : "Zoom Image"}
                    </span>
                  </div>
                </div>

                {/* Primary Card Image */}
                <img 
                  src={item.url} 
                  alt={isRtl ? item.titleUr : item.titleEn} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox zoomed backdrop modals overlay */}
      <AnimatePresence>
        {zoomImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            {/* Close touch area button */}
            <button
              onClick={() => setZoomImg(null)}
              className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition focus:outline-none"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Lightbox card content */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl bg-stone-900 border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={zoomImg} 
                alt="Zoomed View" 
                className="w-full max-h-[75vh] object-contain block"
                referrerPolicy="no-referrer"
              />
              
              {/* Optional footer label based on search matching */}
              {(() => {
                const matched = GALLERY.find(g => g.url === zoomImg);
                if (!matched) return null;
                return (
                  <div className="bg-black/95 text-stone-300 p-4 border-t border-white/5 flex items-center justify-between text-xs sm:text-sm">
                    <span className={`font-bold text-white ${isRtl ? "font-urdu text-base" : ""}`}>
                      {isRtl ? matched.titleUr : matched.titleEn}
                    </span>
                    <span className="p-1 px-2 text-[10px] sm:text-xs uppercase bg-islamic-green-800 text-islamic-gold-300 font-extrabold rounded">
                      {isRtl ? matched.categoryUr : matched.categoryEn}
                    </span>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
