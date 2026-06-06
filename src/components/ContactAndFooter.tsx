import React, { useState } from "react";
import { TRANSLATIONS, ORG_DETAILS, BANK_DETAILS } from "../data";
import { MapPin, Phone, Mail, MessageCircle, ExternalLink, Send, CheckCircle2, Facebook, Twitter, Instagram, Youtube, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactAndFooterProps {
  lang: "en" | "ur";
}

export default function ContactAndFooter({ lang }: ContactAndFooterProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ur";

  // Inquiry form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !msg) {
      alert(isRtl ? "براہ کرم تمام لازمی فیلڈز پُر کریں۔" : "Please fill in all mandatory fields.");
      return;
    }
    setSuccess(true);
    setName("");
    setEmail("");
    setPhone("");
    setMsg("");
    setTimeout(() => {
      setSuccess(false);
    }, 6000);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div id="contact" className="bg-[#021813] text-stone-200 font-sans">
      
      {/* Contact Section */}
      <section className="py-20 lg:py-28 relative overflow-hidden border-b border-white/5">
        {/* Dynamic geometric overlays */}
        <div className="absolute inset-0 islamic-pattern opacity-5 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
            <div className="inline-block p-1.5 px-3.5 bg-islamic-gold-400/10 text-islamic-gold-300 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest mb-3">
              {isRtl ? "شعبہ رابطہ" : "Communication Office"}
            </div>
            <h3 className={`text-3xl md:text-4xl font-extrabold text-white tracking-tight ${isRtl ? "font-urdu" : "font-display"}`}>
              {t.contactTitle}
            </h3>
            <p className={`mt-3 text-stone-400 text-sm md:text-base leading-relaxed ${isRtl ? "font-urdu text-lg" : "font-sans font-light"}`}>
              {t.contactSubtitle}
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-islamic-gold-400 to-transparent mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Column LHS: Office Detail Vectors & Maps */}
            <div className="lg:col-span-5 bg-white/5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-white/10">
              
              <div className="space-y-6">
                <div>
                  <h4 className={`text-xl font-bold text-islamic-gold-300 ${isRtl ? "font-urdu text-2xl text-right" : "font-display"}`}>
                    {isRtl ? ORG_DETAILS.nameUr : ORG_DETAILS.nameEn}
                  </h4>
                  <p className={`text-xs text-stone-400 uppercase tracking-widest mt-1 font-mono ${isRtl ? "text-right" : ""}`}>
                    {t.regNoLabel}: {ORG_DETAILS.regNo}
                  </p>
                </div>

                {/* Vertical lists of details */}
                <div className="space-y-5 font-sans">
                  
                  {/* Address info row */}
                  <div className={`p-4 bg-white/5 border border-white/5 rounded-xl flex items-start space-x-3.5 ${isRtl ? "flex-row-reverse space-x-reverse" : ""}`}>
                    <div className="p-2 bg-islamic-gold-500/10 rounded-lg text-islamic-gold-400 flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-xs uppercase tracking-wider text-stone-400 font-bold">{t.addressLabel}</h5>
                      <p className={`text-sm text-stone-200 mt-1 leading-relaxed ${isRtl ? "font-urdu text-right text-base" : ""}`}>
                        {isRtl ? ORG_DETAILS.addressUr : ORG_DETAILS.addressEn}
                      </p>
                    </div>
                  </div>

                  {/* Mobile phone row */}
                  <div className={`p-4 bg-white/5 border border-white/5 rounded-xl flex items-start space-x-3.5 ${isRtl ? "flex-row-reverse space-x-reverse" : ""}`}>
                    <div className="p-2 bg-islamic-gold-500/10 rounded-lg text-islamic-gold-400 flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-xs uppercase tracking-wider text-stone-400 font-bold">{t.phoneLabel}</h5>
                      <p className="text-sm text-stone-200 font-bold font-mono mt-1">{ORG_DETAILS.phone}</p>
                    </div>
                  </div>

                  {/* Email address row */}
                  <div className={`p-4 bg-white/5 border border-white/5 rounded-xl flex items-start space-x-3.5 ${isRtl ? "flex-row-reverse space-x-reverse" : ""}`}>
                    <div className="p-2 bg-islamic-gold-500/10 rounded-lg text-islamic-gold-400 flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-xs uppercase tracking-wider text-stone-400 font-bold">{t.emailLabel}</h5>
                      <p className="text-sm text-stone-200 font-semibold font-mono mt-1 select-all">{ORG_DETAILS.email}</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Action Buttons list (Call, WhatsApp, Google Maps) */}
              <div className={`mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full ${isRtl ? "direction-rtl" : ""}`}>
                
                {/* Call Now Button */}
                <a
                  href={`tel:${ORG_DETAILS.phone.replace(/[^0-9+]/g, "")}`}
                  className="p-3.5 bg-islamic-gold-500 hover:bg-islamic-gold-400 text-islamic-green-950 rounded-xl font-bold tracking-wide text-xs sm:text-sm text-center shadow flex items-center justify-center space-x-1.5 transition active:scale-95"
                >
                  <Phone className="w-4 h-4" />
                  <span>{isRtl ? "فون کریں" : "Call Now"}</span>
                </a>

                {/* WhatsApp Chat Button */}
                <a
                  href={`https://wa.me/${ORG_DETAILS.whatsapp.replace(/[^0-9]/g, "")}?text=Assalamu%20Alaikum%20Darul%20Uloom%20Raza-E-Gous-E-Azam%20team.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs sm:text-sm text-center shadow flex items-center justify-center space-x-1.5 transition active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>WhatsApp</span>
                </a>

                {/* Google Maps link button */}
                <a
                  href={ORG_DETAILS.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-stone-200 font-bold text-xs sm:text-sm text-center flex items-center justify-center space-x-1.5 transition active:scale-95"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>{isRtl ? "گوگل نقشہ" : "Google Maps"}</span>
                </a>

              </div>

            </div>

            {/* Column RHS: Interactive inquiry form */}
            <div className="lg:col-span-7 bg-white/5 rounded-3xl p-6 sm:p-8 md:p-10 border border-white/10 flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                {!success ? (
                  <motion.form
                    key="contact-inquiry-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleInquirySubmit}
                    className={`space-y-5 ${isRtl ? "text-right" : "text-left"}`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div>
                        <label className={`block text-xs font-bold uppercase tracking-wider text-stone-400 mb-2 ${isRtl ? "font-urdu text-sm" : ""}`}>
                          {t.contactName} <span className="text-amber-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={isRtl ? "اپنا نام لکھیں" : "e.g. Abdullah Khan"}
                          className={`w-full py-3 px-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-islamic-gold-400 text-stone-100 placeholder-stone-500 text-sm ${isRtl ? "text-right" : ""}`}
                        />
                      </div>

                      {/* Phone input */}
                      <div>
                        <label className={`block text-xs font-bold uppercase tracking-wider text-stone-400 mb-2 ${isRtl ? "font-urdu text-sm" : ""}`}>
                          {t.contactPhone} <span className="text-amber-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={isRtl ? "اپنا فون نمبر لکھیں" : "e.g. +91 99999 88888"}
                          className="w-full py-3 px-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-islamic-gold-400 text-stone-100 placeholder-stone-500 text-sm font-mono text-left"
                        />
                      </div>
                    </div>

                    {/* Email optional */}
                    <div>
                      <label className={`block text-xs font-bold uppercase tracking-wider text-stone-400 mb-2 ${isRtl ? "font-urdu text-sm" : ""}`}>
                        {t.contactEmail} ({isRtl ? "اختیاری" : "Optional"})
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. abdullah@example.com"
                        className="w-full py-3 px-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-islamic-gold-400 text-stone-100 placeholder-stone-500 text-sm font-mono text-left"
                      />
                    </div>

                    {/* Text Message area */}
                    <div>
                      <label className={`block text-xs font-bold uppercase tracking-wider text-stone-400 mb-2 ${isRtl ? "font-urdu text-sm" : ""}`}>
                        {t.contactMsg} <span className="text-amber-500">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={msg}
                        onChange={(e) => setMsg(e.target.value)}
                        placeholder={isRtl ? "اپنا پیغام یہاں تفصیل سے تحریر کریں۔" : "Type your query, appointment requests, or sponsorship message here..."}
                        className={`w-full py-3 px-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-islamic-gold-400 text-stone-100 placeholder-stone-500 text-sm ${isRtl ? "text-right" : ""}`}
                      />
                    </div>

                    {/* Submit handler */}
                    <button
                      type="submit"
                      className={`w-full flex items-center justify-center space-x-2 py-3.5 bg-white/10 hover:bg-white/15 border border-white/10 hover:border-islamic-gold-400 rounded-xl font-bold text-sm text-stone-100 transition duration-300 active:scale-95 cursor-pointer ${isRtl ? "flex-row-reverse space-x-reverse font-urdu" : ""}`}
                    >
                      <Send className={`w-4 h-4 ${isRtl ? "rotate-180 mr-1.5 ML-0" : "ml-1.5"}`} />
                      <span>{t.contactSubmit}</span>
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="inquiry-success-message"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center flex flex-col items-center justify-center my-auto"
                  >
                    <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-400/30 text-emerald-400 rounded-full flex items-center justify-center p-3 mb-6 shadow">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <h4 className={`text-xl font-bold text-white ${isRtl ? "font-urdu" : "font-display"}`}>
                      {isRtl ? "رابطہ پیغام کامیابی سے بھیجا گیا!" : "Inquiry Delivered!"}
                    </h4>

                    <p className={`mt-3 text-stone-400 text-sm max-w-sm ${isRtl ? "urdu-text" : "font-sans leading-relaxed"}`}>
                      {t.contactSuccess}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>
      </section>

      {/* Main Footer Block */}
      <footer className="py-14 sm:py-20 relative overflow-hidden bg-[#01100d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            
            {/* Box Col 1: Brand Info */}
            <div className={isRtl ? "text-right" : "text-left"}>
              <h5 className={`text-lg font-bold text-islamic-gold-300 ${isRtl ? "font-urdu text-xl" : "font-display"}`}>
                {isRtl ? ORG_DETAILS.nameUr : ORG_DETAILS.nameEn}
              </h5>
              <p className="text-[10px] text-stone-400 tracking-widest uppercase mt-0.5 font-mono">{t.regNoLabel}: {ORG_DETAILS.regNo}</p>
              
              <p className={`mt-4 text-stone-400 text-xs leading-relaxed max-w-xs ${isRtl ? "font-urdu text-sm" : ""}`}>
                {isRtl 
                  ? "دارالعلوم رضاِ غوث اعظم ہاویری شہر اور اردگرد کے دیہات کے بچوں کے لیے خالص دینی اور اخلاقی تعلیم کا مرکز ہے۔ آپ کے عطیات اس کارِ خیر کے تسلسل کا ذریعہ ہیں۔" 
                  : "Preserving and promoting genuine Quranic education, moral character grooming, and supportive lodging layouts for future generations and deserving youngsters."}
              </p>
            </div>

            {/* Box Col 2: Navigation map points */}
            <div className={`space-y-4 ${isRtl ? "text-right" : ""}`}>
              <h6 className="text-xs uppercase tracking-widest text-islamic-gold-400 font-extrabold">{isRtl ? "فوری روابط" : "Quick Navigation"}</h6>
              <div className="flex flex-col space-y-2 text-xs font-semibold">
                <a href="#about" className="text-stone-400 hover:text-white transition">{t.navAbout}</a>
                <a href="#programs" className="text-stone-400 hover:text-white transition">{t.navPrograms}</a>
                <a href="#why-donate" className="text-stone-400 hover:text-white transition">{t.navWhyDonate}</a>
                <a href="#gallery" className="text-stone-400 hover:text-white transition">{t.navGallery}</a>
                <a href="#donation" className="text-stone-400 text-islamic-gold-300 hover:text-white transition font-bold">{t.navDonation}</a>
              </div>
            </div>

            {/* Box Col 3: Quick Bank credentials values */}
            <div className={`space-y-4 ${isRtl ? "text-right" : ""}`}>
              <h6 className="text-xs uppercase tracking-widest text-islamic-gold-400 font-extrabold">{isRtl ? "بینک اکاؤنٹ معلومات" : "Direct Banking"}</h6>
              <div className="space-y-2 text-xs text-stone-400 font-mono">
                <p><span className="font-sans text-stone-500">Account:</span> {BANK_DETAILS.accountNumber}</p>
                <p><span className="font-sans text-stone-500">IFSC Code:</span> {BANK_DETAILS.ifscCode}</p>
                <p><span className="font-sans text-stone-500">Bank:</span> State Bank of India</p>
                <p><span className="font-sans text-stone-500">UPI:</span> {BANK_DETAILS.upiId}</p>
              </div>
            </div>

            {/* Box Col 4: Social feeds placeholder */}
            <div className={`space-y-4 ${isRtl ? "text-right" : ""}`}>
              <h6 className="text-xs uppercase tracking-widest text-islamic-gold-400 font-extrabold">{isRtl ? "ہماری سوشل میڈیا فید" : "Connect Socially"}</h6>
              <p className={`text-stone-500 text-xs leading-relaxed max-w-2xs ${isRtl ? "font-urdu text-sm text-stone-400" : ""}`}>
                {isRtl ? "دارالعلوم کی تازہ ترین ویڈیوز اور رپورٹس کے لیے ہمارے سوشل نیٹ ورکس جوائن کریں۔" : "Join our online media spaces to stay updated on educational sessions, events and audits."}
              </p>
              
              <div className={`flex items-center space-x-3.5 pt-2 ${isRtl ? "justify-end flex-row-reverse space-x-reverse" : ""}`}>
                <a href="#" className="p-2 bg-white/5 hover:bg-islamic-gold-500 hover:text-islamic-green-950 rounded-full transition text-stone-400" aria-label="Facebook Link">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 bg-white/5 hover:bg-islamic-gold-500 hover:text-islamic-green-950 rounded-full transition text-stone-400" aria-label="Twitter Link">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 bg-white/5 hover:bg-islamic-gold-500 hover:text-islamic-green-950 rounded-full transition text-stone-400" aria-label="Instagram Link">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 bg-white/5 hover:bg-islamic-gold-500 hover:text-islamic-green-950 rounded-full transition text-stone-400" aria-label="YouTube Link">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Golden Quote Block */}
          <div className="mt-14 pt-10 border-t border-white/5 flex flex-col items-center text-center space-y-4 relative">
            <span className="text-2xl md:text-3xl text-islamic-gold-400 font-extrabold tracking-widest font-urdu">
              الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
            </span>
            <div className="relative">
              {/* Quote icon banner background */}
              <p className={`text-stone-300 italic text-base md:text-lg max-w-2xl text-center font-display ${isRtl ? "font-urdu urdu-text leading-relaxed text-islamic-gold-300" : "font-semibold"}`}>
                “The best among you are those who learn the Quran and teach it.”
              </p>
              <p className="text-[10px] text-stone-500 font-bold uppercase mt-1 tracking-widest">
                — Sahih al-Bukhari (5027)
              </p>
            </div>
          </div>

          {/* Copywrite notice & Back-to-top Floating action */}
          <div className={`mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 font-semibold tracking-wider uppercase md:flex-row ${isRtl ? "sm:flex-row-reverse" : ""}`}>
            <p className={isRtl ? "font-urdu text-stone-400 select-none normal-case tracking-normal" : ""}>
              © {new Date().getFullYear()} {t.footerRights}
            </p>
            
            <button
              onClick={scrollToTop}
              className="mt-4 sm:mt-0 p-2.5 bg-white/5 hover:bg-islamic-gold-550 border border-white/10 hover:border-islamic-gold-400/40 text-stone-300 rounded-lg hover:text-white transition flex items-center gap-1 hover:shadow-lg cursor-pointer"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className={isRtl ? "font-urdu normal-case tracking-normal" : ""}>{isRtl ? "اوپر جائیں" : "Back to Top"}</span>
            </button>
          </div>

        </div>
      </footer>

    </div>
  );
}
