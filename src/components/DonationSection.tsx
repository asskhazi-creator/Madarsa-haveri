import React, { useState } from "react";
import { TRANSLATIONS, BANK_DETAILS, ORG_DETAILS } from "../data";
import { Coins, CreditCard, Copy, Check, QrCode, Building, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface DonationSectionProps {
  lang: "en" | "ur";
}

export default function DonationSection({ lang }: DonationSectionProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ur";

  // State managers
  const [selectedPreset, setSelectedPreset] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donorName, setDonorName] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorType, setDonorType] = useState("Sadaqah"); // Sadaqah, Zakat, Lillah, General
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "bank">("upi"); // UPI or Bank
  
  // Clipboard copied indicators
  const [copiedField, setCopiedField] = useState<string | null>(null);
  
  // Submission success
  const [submitted, setSubmitted] = useState(false);

  // Preset amounts
  const presetAmounts = [100, 500, 1000, 2500, 5000, 10000];

  const getActiveAmount = () => {
    if (selectedPreset !== null) {
      return selectedPreset;
    }
    return parseFloat(customAmount) || 0;
  };

  const handlePresetSelect = (amount: number) => {
    setSelectedPreset(amount);
    setCustomAmount("");
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (/^\d*$/.test(val)) {
      setCustomAmount(val);
      setSelectedPreset(null);
    }
  };

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  const handleSubmitNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (getActiveAmount() <= 0) {
      alert(isRtl ? "براہ کرم عطیہ کی درست رقم درج کریں۔" : "Please enter a valid donation amount.");
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setDonorName("");
    setDonorPhone("");
    setDonorEmail("");
    setSelectedPreset(1000);
    setCustomAmount("");
  };

  return (
    <section 
      id="donation" 
      className="py-20 lg:py-28 bg-islamic-green-950 text-white relative overflow-hidden"
    >
      {/* Absolute Islamic Background Lattice Mesh */}
      <div className="absolute inset-0 islamic-pattern opacity-10 pointer-events-none"></div>
      
      {/* Elegant Radial Gradients */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-islamic-gold-500/10 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-emerald-600/10 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <div className="inline-block p-1.5 px-3.5 bg-islamic-gold-400/10 text-islamic-gold-300 border border-islamic-gold-400/20 rounded-full text-xs font-bold uppercase tracking-widest mb-3">
            {isRtl ? "عطیات و صدقات" : "Financial Contributions"}
          </div>
          <h3 className={`text-3xl md:text-5xl font-extrabold tracking-tight text-white ${isRtl ? "font-urdu text-4xl" : "font-display"}`}>
            {t.donationTitle}
          </h3>
          <p className={`mt-3 text-stone-300 text-sm md:text-base leading-relaxed ${isRtl ? "font-urdu text-lg" : "font-sans font-light"}`}>
            {t.donationSubtitle}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-islamic-gold-400 to-transparent mt-5 rounded-full"></div>
        </div>

        {/* Outer Split Card Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* LHS: Amount Selectors & Donor Information Form Details */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 md:p-10 glass-panel-dark backdrop-blur-md flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="donation-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmitNotification}
                  className={`space-y-6 ${isRtl ? "text-right" : "text-left"}`}
                >
                  {/* Category selections (Sadaqah, Zakat etc.) */}
                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider text-islamic-gold-300 mb-3 ${isRtl ? "font-urdu text-sm" : ""}`}>
                      {isRtl ? "عطیہ کی قسم منتخب کریں" : "Select Contribution Mode"}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {["Sadaqah", "Zakat", "Lillah", "General"].map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setDonorType(mode)}
                          className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                            donorType === mode 
                              ? "bg-gradient-to-r from-islamic-gold-500 to-amber-600 border-islamic-gold-400 text-islamic-green-950 shadow-md transform scale-[1.02]" 
                              : "bg-islamic-green-900/40 border-white/10 text-stone-200 hover:bg-islamic-green-900/70"
                          } ${isRtl ? "font-urdu" : ""}`}
                        >
                          {mode === "Sadaqah" && (isRtl ? "صدقہ" : "Sadaqah")}
                          {mode === "Zakat" && (isRtl ? "زکوٰۃ" : "Zakat")}
                          {mode === "Lillah" && (isRtl ? "للہ" : "Lillah")}
                          {mode === "General" && (isRtl ? "عام عطیہ" : "General Donation")}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Preset Values */}
                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider text-islamic-gold-300 mb-3 ${isRtl ? "font-urdu text-sm" : ""}`}>
                      {t.quickDonation}
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {presetAmounts.map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => handlePresetSelect(amt)}
                          className={`py-3.5 px-3 rounded-xl text-sm font-bold border transition-all ${
                            selectedPreset === amt 
                              ? "bg-islamic-gold-500 border-islamic-gold-300 text-islamic-green-950 shadow-lg scale-[1.01]" 
                              : "bg-white/5 border-white/10 text-stone-200 hover:bg-white/10"
                          }`}
                        >
                          ₹{amt.toLocaleString("en-IN")}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Custom values field */}
                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider text-islamic-gold-300 mb-2.5 ${isRtl ? "font-urdu text-sm text-stone-300" : ""}`}>
                      {t.customAmount}
                    </label>
                    <div className="relative rounded-xl shadow-sm">
                      <div className={`absolute inset-y-0 flex items-center pointer-events-none text-stone-400 pl-4 ${isRtl ? "right-4 left-auto" : "left-4"}`}>
                        <span className="text-lg font-bold">₹</span>
                      </div>
                      <input
                        type="text"
                        name="customAmountInput"
                        value={customAmount}
                        onChange={handleCustomChange}
                        placeholder={isRtl ? "رقم درج کریں" : "Enter other amount"}
                        className={`block w-full py-3 px-10 bg-white/5 border border-white/10 rounded-xl text-lg font-bold text-white focus:outline-none focus:ring-2 focus:ring-islamic-gold-400 focus:border-transparent tracking-widest ${isRtl ? "text-right" : "text-left"}`}
                      />
                    </div>
                  </div>

                  {/* Donor personal particulars */}
                  <div className="border-t border-white/15 pt-6 space-y-4">
                    <label className={`block text-xs font-bold uppercase tracking-wider text-islamic-gold-300 mb-1 ${isRtl ? "font-urdu text-sm" : ""}`}>
                      {isRtl ? "عطیہ دہندہ کی معلومات (اختیاری)" : "Donor Notification Informant (Optional)"}
                    </label>
                    
                    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${isRtl ? "direction-rtl" : ""}`}>
                      <div>
                        <input
                          type="text"
                          placeholder={isRtl ? "پورا نام" : "Your Full Name"}
                          value={donorName}
                          onChange={(e) => setDonorName(e.target.value)}
                          className={`w-full py-2.5 px-4 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-islamic-gold-400 ${isRtl ? "text-right" : "text-left"}`}
                        />
                      </div>
                      <div>
                        <input
                          type="tel"
                          placeholder={isRtl ? "فون نمبر" : "Mobile Number"}
                          value={donorPhone}
                          onChange={(e) => setDonorPhone(e.target.value)}
                          className={`w-full py-2.5 px-4 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-islamic-gold-400 ${isRtl ? "text-right" : "text-left"}`}
                        />
                      </div>
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder={isRtl ? "ای میل ایڈریس" : "Email Address (for receipt notification)"}
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        className={`w-full py-2.5 px-4 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-islamic-gold-400 ${isRtl ? "text-right" : "text-left"}`}
                      />
                    </div>
                  </div>

                  {/* Summary of what they are giving */}
                  <div className={`p-4 bg-islamic-green-900/60 border border-islamic-gold-400/20 rounded-xl flex items-center justify-between ${isRtl ? "flex-row-reverse" : ""}`}>
                    <span className={`text-stone-300 text-sm font-semibold ${isRtl ? "font-urdu" : ""}`}>
                      {isRtl ? "منتخب کردہ کل رقم" : "Pending Order Amount"}
                    </span>
                    <span className="text-xl font-black text-islamic-gold-300">
                      ₹{getActiveAmount().toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* Send request */}
                  <button
                    type="submit"
                    className={`w-full flex items-center justify-center space-x-2 py-4 bg-gradient-to-r from-islamic-gold-400 to-amber-600 hover:from-islamic-gold-300 hover:to-amber-500 text-islamic-green-950 font-black text-base md:text-lg rounded-xl shadow-lg hover:shadow-islamic-gold-500/20 active:scale-[0.99] transition cursor-pointer ${isRtl ? "flex-row-reverse space-x-reverse font-urdu" : ""}`}
                  >
                    <span>{t.donateBtnNow}</span>
                    <ArrowRight className={`w-5 h-5 ml-2 ${isRtl ? "rotate-180 mr-2 ml-0" : ""}`} />
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="donation-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center flex flex-col items-center justify-center my-auto"
                >
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-400/30 text-emerald-400 rounded-full flex items-center justify-center p-3 mb-6 shadow-lg shadow-emerald-500/10">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  
                  <h4 className={`text-2xl font-bold text-white ${isRtl ? "font-urdu" : "font-display"}`}>
                    {isRtl ? "عطیہ کی اطلاع موصول ہوئی!" : "Notification Logged Successfully!"}
                  </h4>
                  
                  <p className={`mt-3 text-stone-300 text-sm max-w-md ${isRtl ? "urdu-text" : "font-sans leading-relaxed"}`}>
                    {isRtl 
                      ? `جزاکم اللہ خیرا! دارالعلوم انتظامیہ کو آپ کے ₹${getActiveAmount().toLocaleString("en-IN")} کے عطیہ کی اطلاع موصول ہو گئی ہے۔ برائے مہربانی عطیہ کی رقم اپنے منتخب کردہ طریقے (UPI یا بینک ٹرانسفر) کے ذریعے دائیں ہاتھ پر دی گئی تفصیلات کے مطابق بھیجیں۔` 
                      : `Jazakumullahu Khairan! We have queued your donation receipt parameters of ₹${getActiveAmount().toLocaleString("en-IN")} (Type: ${donorType}). Please transfer this amount using the details provided on the right.`}
                  </p>

                  <div className="mt-8 p-4 bg-islamic-green-900/80 rounded-xl border border-white/10 text-left w-full max-w-sm space-y-2 text-xs">
                    <p className={`text-center font-bold text-islamic-gold-300 text-sm pb-1 mb-2 border-b border-white/10 ${isRtl ? "font-urdu" : ""}`}>{isRtl ? "عطیہ دہندہ کی رسیپٹ" : "Queued Donor Receipt"}</p>
                    <div className="flex justify-between"><span className="text-stone-400">Donor Name:</span> <span className="font-semibold">{donorName || "--"}</span></div>
                    <div className="flex justify-between"><span className="text-stone-400">Intent Category:</span> <span className="font-semibold text-islamic-gold-400 font-bold uppercase">{donorType}</span></div>
                    <div className="flex justify-between"><span className="text-stone-400">Total Amount:</span> <span className="font-bold text-emerald-400">₹{getActiveAmount()}</span></div>
                  </div>

                  <button
                    onClick={resetForm}
                    className={`mt-8 px-6 py-2.5 bg-white/10 hover:bg-white/15 text-stone-100 text-sm font-semibold rounded-lg transition-all border border-white/5 active:scale-95 ${isRtl ? "font-urdu" : ""}`}
                  >
                    {isRtl ? "ایک اور عطیہ کی اطلاع درج کریں" : "Submit Another Notification"}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RHS: Bank Account Details or UPI QR Code */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Toggle Payment Methods */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-1.5 flex space-x-1.5 glass-panel-dark">
              <button
                onClick={() => setPaymentMethod("upi")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                  paymentMethod === "upi"
                    ? "bg-islamic-green-800 border-l border-r border-islamic-gold-500/40 text-white shadow-md"
                    : "text-stone-300 hover:text-white"
                } ${isRtl ? "font-urdu flex-row-reverse space-x-reverse" : ""}`}
              >
                <QrCode className="w-4 h-4 text-islamic-gold-400" />
                <span>{t.upiTransfer}</span>
              </button>
              
              <button
                onClick={() => setPaymentMethod("bank")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                  paymentMethod === "bank"
                    ? "bg-islamic-green-800 border-l border-r border-islamic-gold-500/40 text-white shadow-md"
                    : "text-stone-300 hover:text-white"
                } ${isRtl ? "font-urdu flex-row-reverse space-x-reverse" : ""}`}
              >
                <Building className="w-4 h-4 text-islamic-gold-400" />
                <span>{isRtl ? "بینک اکاؤنٹ" : "Bank Details"}</span>
              </button>
            </div>

            {/* Main Content card based on payment choice */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 flex-grow glass-panel-dark backdrop-blur-md flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {paymentMethod === "upi" ? (
                  <motion.div
                    key="upi-panel"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center space-y-6 flex-grow"
                  >
                    <span className="text-xs text-stone-300 tracking-wider font-semibold uppercase">{isRtl ? "آفیشل یو پی آئی کیو آر کوڈ" : "Official UPI QR Code Gateway"}</span>
                    
                    {/* Simulated High-Quality QR Frame */}
                    <div className="bg-white p-4 rounded-2xl shadow-xl border-4 border-islamic-gold-400 relative group flex flex-col items-center justify-center">
                      {/* Fake Custom Stylized QR SVG representation */}
                      <svg
                        className="w-48 h-48 text-stone-900"
                        viewBox="0 0 100 100"
                        fill="currentColor"
                      >
                        {/* QR Grid Boxes Mockup */}
                        <path d="M5,5 h20 v20 h-20 z M13,13 h4 v4 h-4 z" />
                        <path d="M5,75 h20 v20 h-20 z M13,83 h4 v4 h-4 z" />
                        <path d="M75,5 h20 v20 h-20 z M83,13 h4 v4 h-4 z" />
                        <path d="M40,10 h10 v5 h-10 z M55,5 h5 v10 h-5 z" />
                        <path d="M35,25 h15 v5 h-15 z M60,20 h5 v15 h-5 z" />
                        <path d="M10,40 h15 v5 h-15 z M45,35 h5 v10 h-5 z" />
                        <path d="M30,50 h10 v5 h-10 z M65,45 h15 v5 h-15 z" />
                        <path d="M80,30 h10 v15 h-10 z M25,60 h20 v5 h-20 z" />
                        <path d="M50,60 h10 v15 h-10 z M75,55 h10 v30 h-10 z" />
                        <path d="M60,70 h30 v5 h-30 z" />
                        <path d="M15,80 h5 v10 h-5 z M45,85 h20 v5 h-20 z" />
                        <circle cx="50" cy="50" r="12" className="text-islamic-green-900" fill="currentColor" />
                      </svg>
                      {/* Miniature Logo centered in QR */}
                      <div className="absolute inset-0 m-auto w-10 h-10 bg-white border border-islamic-gold-500 rounded-full flex items-center justify-center overflow-hidden shadow">
                        <span className="text-xs font-black text-islamic-green-950 font-urdu">رضا</span>
                      </div>
                      
                      {/* Dynamic amount indicator overlaid on QR card */}
                      <div className="mt-2 text-xs font-bold text-stone-500 bg-stone-100 rounded px-2 py-0.5 mt-3">
                        Amount: ₹{getActiveAmount().toLocaleString("en-IN")}
                      </div>
                    </div>

                    {/* Scan prompt instruction */}
                    <div className="space-y-2">
                      <p className={`text-sm text-stone-200 ${isRtl ? "urdu-text" : ""}`}>
                        {t.upiMessage}
                      </p>
                      
                      {/* Copyable UPI ID row container */}
                      <div className="flex items-center justify-center space-x-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 max-w-sm mx-auto">
                        <span className="text-stone-300 font-mono text-xs font-bold select-all tracking-wider">
                          {BANK_DETAILS.upiId}
                        </span>
                        <button
                          onClick={() => copyToClipboard(BANK_DETAILS.upiId, "upiId")}
                          className="p-1.5 text-stone-400 hover:text-white hover:bg-white/10 rounded-lg transition"
                          title="Copy UPI ID"
                        >
                          {copiedField === "upiId" ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                  </motion.div>
                ) : (
                  <motion.div
                    key="bank-panel"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5 flex-grow"
                  >
                    <div className={`text-center mb-4 ${isRtl ? "text-right" : ""}`}>
                      <span className="text-xs text-stone-300 tracking-wider font-semibold uppercase">{isRtl ? "آفیشل بینک اکاؤنٹ کی تفصیلات" : "Official Bank Account Details"}</span>
                      <h5 className="text-base font-extrabold text-islamic-gold-300 mt-1">{t.bankTransfer}</h5>
                    </div>

                    {/* Bank Details Table Row */}
                    <div className="space-y-3 font-sans text-sm">
                      
                      {/* Holder Class key-value */}
                      <div className="bg-white/5 border border-white/5 p-3 rounded-xl flex items-center justify-between">
                        <div className={isRtl ? "text-right" : ""}>
                          <p className="text-[10px] text-stone-400 uppercase tracking-widest">{t.accName}</p>
                          <p className="font-bold text-white text-xs sm:text-sm mt-0.5">{BANK_DETAILS.accountName}</p>
                        </div>
                        <button
                          onClick={() => copyToClipboard(BANK_DETAILS.accountName, "accHolder")}
                          className="p-2 text-stone-400 hover:text-white"
                        >
                          {copiedField === "accHolder" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Bank Name */}
                      <div className="bg-white/5 border border-white/5 p-3 rounded-xl flex items-center justify-between">
                        <div className={isRtl ? "text-right" : ""}>
                          <p className="text-[10px] text-stone-400 uppercase tracking-widest">{t.bankName}</p>
                          <p className="font-bold text-white text-xs sm:text-sm mt-0.5">{BANK_DETAILS.bankName}</p>
                        </div>
                        <button
                          onClick={() => copyToClipboard(BANK_DETAILS.bankName, "bankName")}
                          className="p-2 text-stone-400 hover:text-white"
                        >
                          {copiedField === "bankName" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Account Number */}
                      <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex items-center justify-between">
                        <div className={isRtl ? "text-right" : ""}>
                          <p className="text-[10px] text-stone-400 uppercase tracking-widest">{t.accNumber}</p>
                          <p className="font-mono font-bold text-lg text-emerald-300 tracking-wider mt-0.5">{BANK_DETAILS.accountNumber}</p>
                        </div>
                        <button
                          onClick={() => copyToClipboard(BANK_DETAILS.accountNumber, "accNumber")}
                          className="p-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-stone-300 hover:text-white"
                        >
                          {copiedField === "accNumber" ? <Check className="w-4.5 h-4.5 text-emerald-400" /> : <Copy className="w-4.5 h-4.5" />}
                        </button>
                      </div>

                      {/* IFSC Code */}
                      <div className="bg-white/5 border border-white/5 p-3 rounded-xl flex items-center justify-between">
                        <div className={isRtl ? "text-right" : ""}>
                          <p className="text-[10px] text-stone-400 uppercase tracking-widest">{t.ifsc}</p>
                          <p className="font-mono font-black text-white text-xs sm:text-sm mt-0.5 tracking-wider">{BANK_DETAILS.ifscCode}</p>
                        </div>
                        <button
                          onClick={() => copyToClipboard(BANK_DETAILS.ifscCode, "ifsc")}
                          className="p-2 text-stone-400 hover:text-white"
                        >
                          {copiedField === "ifsc" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Branch Name */}
                      <div className="bg-white/5 border border-white/5 p-3 rounded-xl flex items-center justify-between">
                        <div className={isRtl ? "text-right" : ""}>
                          <p className="text-[10px] text-stone-400 uppercase tracking-widest">{t.branch}</p>
                          <p className="font-semibold text-white text-xs sm:text-sm mt-0.5">{BANK_DETAILS.branchName}</p>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
