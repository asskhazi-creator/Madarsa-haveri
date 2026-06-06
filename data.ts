import { Program, Testimonial, StatItem, GalleryItem } from "./types";

export const ORG_DETAILS = {
  nameEn: "Darul Uloom Raza-E-Gous-E-Azam",
  nameUr: "دارالعلوم رضاِ غوث اعظم",
  addressEn: "Taj Nagar, Haveri – 581110, Karnataka, India",
  addressUr: "تاج نگر، ہاویری - 581110، کرناٹک، انڈیا",
  phone: "+91 9886735795",
  whatsapp: "+91 9886735795",
  email: "razaegouseazam@gmail.com",
  regNo: "DRHR/SOR/892/2019-20",
  googleMapsLink: "https://maps.google.com/?q=Taj+Nagar,+Haveri+-+581110,+Karnataka,+India"
};

export const BANK_DETAILS = {
  accountName: "Darul Uloom Raza-E-Gous-E-Azam",
  bankName: "State Bank of India (SBI)",
  accountNumber: "38920192025",
  ifscCode: "SBIN0000844",
  branchName: "Haveri Branch",
  upiId: "razaegouseazam@sbi",
  // Let's create a beautiful generic QR code simulator using external API or a clean Styled QR component inside React with canvas!
  qrMockData: "upi://pay?pa=razaegouseazam@sbi&pn=Darul%20Uloom%20Raza%20E%20Gous%20E%20Azam&am=1000&cu=INR"
};

export const TRANSLATIONS = {
  en: {
    langLabel: "اردو",
    navHome: "Home",
    navAbout: "About Us",
    navPrograms: "Programs",
    navWhyDonate: "Why Donate",
    navDonation: "Donate Now",
    navGallery: "Gallery",
    navContact: "Contact",
    heroTitle: "Supporting Islamic Education for Future Generations",
    heroSubtitle: "Welcome to Darul Uloom Raza-E-Gous-E-Azam. Join us in nurturing young minds with standard Quranic education, ethical Islamic values, and academic instruction.",
    heroDonateBtn: "Donate Now",
    heroContactBtn: "Contact Us",
    heroWhatsappBtn: "WhatsApp Chat",
    aboutTitle: "About Our Madarsa",
    aboutSubtitle: "Dedicated to Academic Excellence, Spiritual Growth & Character Building",
    aboutPara1: "Darul Uloom Raza-E-Gous-E-Azam of Taj Nagar, Haveri, Karnataka is a premier institution established to preserve, practice, and disseminate authentic Islamic knowledge. We specialize in providing specialized environments for children and young adults to master the Quran and lead lives aligned with noble Islamic virtues.",
    aboutPara2: "Through structured courses, experienced faculty, and generous community support, we offer free education, food, and lodging to deserving and underprivileged students. We believe that empowering children with standard modern ethics alongside traditional Islamic literacy prepares them to play constructive roles in society.",
    aboutFeature1: "Traditional Arabic & Urdu Literacy",
    aboutFeature2: "Complete Hifz-ul-Quran Programs",
    aboutFeature3: "Ethical & Moral Upbringing",
    aboutFeature4: "Community Welfare & Support Services",
    missionTitle: "Our Mission",
    missionDesc: "To provide quality Islamic education, nurture moral values, preserve Islamic knowledge, and serve the community through religious guidance and learning.",
    visionTitle: "Our Vision",
    visionDesc: "To become a leading Islamic educational institution that develops knowledgeable, responsible, and spiritually strong Muslims.",
    programsTitle: "Educational Programs",
    programsSubtitle: "Developing Knowledge, Faith & Integrity in Young Muslims",
    whyDonateTitle: "The Noble Call of Giving",
    whyDonateSubtitle: "Your charity paves the path of knowledge and stands as an eternal reward (Sadaqah Jariyah).",
    whyDonatePara: "The Quran teaches us that whatever we spend in the way of Allah will be compensated and rewarded multiple times. By supporting Darul Uloom Raza-E-Gous-E-Azam, you directly contribute to preserving the word of Allah and enabling young students to become torches of guidance.",
    donationTitle: "Make a Contribution",
    donationSubtitle: "Every contribution, no matter the size, helps shape a student's life and rewards you in this life and the hereafter.",
    quickDonation: "Select Preset Amount",
    customAmount: "Or enter a custom amount (₹)",
    donateBtnNow: "Process Donation Notification",
    bankTransfer: "Direct Bank Transfer Details",
    bankName: "Bank Name",
    accName: "Account Holder Name",
    accNumber: "Account Number",
    ifsc: "IFSC Code",
    branch: "Branch",
    upiTransfer: "Scan & Support via UPI App",
    upiIdHint: "UPI ID",
    upiMessage: "You can send your contributions using any UPI scanner app (Google Pay, PhonePe, Paytm) into our official account.",
    statsTitle: "Our Impact in Numbers",
    statsSubtitle: "The fruit of continuous faith, hard work, and your kind support",
    galleryTitle: "Our Photo Gallery",
    gallerySubtitle: "Glimpses of daily life, educational classes, and events",
    galleryAll: "Show All",
    testimonialsTitle: "What the Community Says",
    testimonialsSubtitle: "Heartfelt feedback from parents, well-wishers, and alumni",
    contactTitle: "Reach Out to Us",
    contactSubtitle: "Have questions or want to visit? We are always happy to hear from you.",
    contactName: "Full Name",
    contactEmail: "Email Address",
    contactPhone: "Phone Number",
    contactMsg: "Your Message",
    contactSubmit: "Send Message",
    contactSuccess: "Thank you! Your inquiry has been sent successfully. We will contact you soon.",
    donationAmountSuccess: "Thank you! You selected of amount: ",
    regNoLabel: "Government Registration No",
    footerQuote: "\"The best among you are those who learn the Quran and teach it.\"",
    footerRights: "All Rights Reserved. Darul Uloom Raza-E-Gous-E-Azam.",
    footerAddress: "Taj Nagar, Haveri, Karnataka",
    addressLabel: "Address",
    phoneLabel: "Phone",
    emailLabel: "Email"
  },
  ur: {
    langLabel: "English",
    navHome: "ہوم",
    navAbout: "ہمارے بارے میں",
    navPrograms: "تعلیمی پروگرام",
    navWhyDonate: "کیوں عطیہ کریں",
    navDonation: "عطیہ کریں",
    navGallery: "گیلری",
    navContact: "رابطہ",
    heroTitle: "آنے والی نسلوں کی دینی تعلیم کے لیے تعاون کریں",
    heroSubtitle: "دارالعلوم رضاِ غوث اعظم میں آپ کا استقبال ہے۔ نوجوانوں کے ذہنوں کو معیاری قرآنی تعلیم، اخلاقی اقدار اور علمی رہنمائی کے ساتھ سنوارنے میں ہمارا ساتھ دیں۔",
    heroDonateBtn: "عطیہ کریں",
    heroContactBtn: "رابطہ کریں",
    heroWhatsappBtn: "واٹس ایپ چیٹ",
    aboutTitle: "ہمارے دارالعلوم کے بارے میں",
    aboutSubtitle: "تعلیمی عمدگی، روحانی ترقی اور کردار سازی کے لیے وقف",
    aboutPara1: "دارالعلوم رضاِ غوث اعظم، تاج نگر، ہاویری، کرناٹک ایک ممتاز ادارہ ہے جو مستند اسلامی علم کے تحفظ، اس پر عمل کرنے اور اسے پھیلانے کے لیے قائم کیا گیا ہے۔ ہم بچوں اور نوجوانوں کو قرآن کریم حفظ کرانے اور اسلامی اخلاق کے مطابق زندگی گزارنے کے لیے بہترین ماحول فراہم کرتے ہیں ۔",
    aboutPara2: "منظم تعلیمی نصاب، تجربہ کار اساتذہ اور مخلصین کے تعاون سے، ہم مستحق اور غریب طلباء کو مفت تعلیم، رہائش اور خوراک فراہم کرتے ہیں۔ ہمارا ماننا ہے کہ روایتی اسلامی تعلیم کے ساتھ ساتھ جدید اخلاقی اقدار سے بچوں کو آراستہ کرنا انہیں معاشرے کا ایک مفید اور ذمہ دار شہری بناتا ہے۔",
    aboutFeature1: "روایتی عربی اور اردو تعلیم",
    aboutFeature2: "حفظ القرآن الکریم پروگرام",
    aboutFeature3: "اخلاقی و تربیتی نشوونما",
    aboutFeature4: "معاشرتی فلاح و بہبود کی خدمات",
    missionTitle: "ہمارا مقصد",
    missionDesc: "معیاری دینی تعلیم فراہم کرنا، اسلامی اقدار کو فروغ دینا، اسلامی علوم کا تحفظ کرنا، اور دینی رہنمائی اور تعلیم کے ذریعے معاشرے کی خدمت کرنا ہے۔",
    visionTitle: "ہمارا وژن",
    visionDesc: "ایک ایسا مثالی دینی ادارہ بننا جو علم، کردار اور روحانیت میں نمایاں اور ذمہ دار مسلمان تیار کرے۔",
    programsTitle: "ہمارے تعلیمی شعبے",
    programsSubtitle: "نوجوان مسلمانوں میں علم، ایمان اور دیانت کا فروغ",
    whyDonateTitle: "عطیہ کرنے اور سخاوت کی فضیلت",
    whyDonateSubtitle: "آپ کا عطیہ علم کی راہ ہموار کرتا ہے اور آپ کے لیے صدقۂ جاریہ بنتا ہے۔",
    whyDonatePara: "قرآن پاک ہمیں سکھاتا ہے کہ جو کچھ بھی ہم اللہ کی راہ میں خرچ کرتے ہیں، اللہ پاک اس کا بہترین بدل عطا فرماتا ہے اور اسے کئی گنا بڑھا دیتا ہے۔ دارالعلوم کے کاموں میں تعاون کر کے آپ قرآن پاک کی اشاعت اور بچوں کو دین سکھانے میں براہِ راست حصہ دار بن جاتے ہیں۔",
    donationTitle: "عطیات اور تعاون",
    donationSubtitle: "آپ کا معمولی سا تعاون بھی ایک طالب علم کی زندگی بدل سکتا ہے اور آخرت میں آپ کے لیے صدقہ جاریہ بن سکتا ہے۔",
    quickDonation: "عطیہ کی رقم منتخب کریں",
    customAmount: "یا اپنی مرضی کے مطابق رقم درج کریں (₹)",
    donateBtnNow: "عطیہ کی اطلاع بھیجیں",
    bankTransfer: "بینک اکاؤنٹ کی تفصیلات",
    bankName: "بینک کا نام",
    accName: "اکاؤنٹ ہولڈر کا نام",
    accNumber: "اکاؤنٹ نمبر",
    ifsc: "آئی ایف ایس سی کوڈ",
    branch: "برانچ کا نام",
    upiTransfer: "یو پی آئی (UPI) ایپ کے ذریعے اسکین کریں",
    upiIdHint: "یو پی آئی آئی ڈی",
    upiMessage: "آپ کسی بھی یو پی آئی اسکینر ایپ (جیسے گوگل پے، فون پے، پی ٹی ایم) کے ذریعے آسانی سے ہمارے آفیشل اکاؤنٹ میں عطیہ بھیج سکتے ہیں۔",
    statsTitle: "ہماری کارکردگی کے ارقام",
    statsSubtitle: "مستقل محنت، بھروسہ اور آپ کے مخلصانہ تعاون کا ثمر",
    galleryTitle: "تصویری گیلری",
    gallerySubtitle: "دارالعلوم کے روزمرہ تعلیمی مراحل اور تقریبات کے خوبصورت مناظر",
    galleryAll: "سبھی دیکھیں",
    testimonialsTitle: "معاشرے کی رائے",
    testimonialsSubtitle: "والدین، مخلصین اور دیگر معززین کے تاثرات",
    contactTitle: "ہم سے رابطہ کریں",
    contactSubtitle: "کیا آپ کے پاس کوئی سوال ہے یا آپ دارالعلوم کا دورہ کرنا چاہتے ہیں؟ ہمیں خوشی ہوگی۔",
    contactName: "پورا نام",
    contactEmail: "ای میل ایڈریس",
    contactPhone: "فون نمبر",
    contactMsg: "آپ کا پیغام",
    contactSubmit: "پیغام ارسال کریں",
    contactSuccess: "جزاک اللہ! آپ کا پیغام کامیابی کے ساتھ موصول ہو گیا ہے۔ ہم جلد ہی آپ سے رابطہ کریں گے۔",
    donationAmountSuccess: "شکریہ! آپ نے عطیہ منتخب کیا ہے: ",
    regNoLabel: "سرکاری رجسٹریشن نمبر",
    footerQuote: "\"تم میں سے بہترین شخص وہ ہے جو قرآن سیکھے اور اسے دوسروں کو سکھائے۔\"",
    footerRights: "جملہ حقوق محفوظ ہیں۔ دارالعلوم رضاِ غوث اعظم۔",
    footerAddress: "تاج نگر، ہاویری، کرناٹک",
    addressLabel: "پتہ",
    phoneLabel: "فون",
    emailLabel: "ای میل"
  }
};

export const PROGRAMS: Program[] = [
  {
    id: "quran-nazra",
    icon: "BookOpen",
    titleEn: "Quran Nazra",
    titleUr: "ناظرہ قرآن کریم",
    descEn: "Standard instruction for young children focusing on perfect phonics (Tajweed), letter identification, and correct recitation fluency.",
    descUr: "تجوید و مخارج کی درستی، حروف کی پہچان اور روانی کے ساتھ قرآن پاک کی تلاوت سیکھنے کا بنیادی پروگرام۔",
    image: "https://images.unsplash.com/photo-1598133894002-3f13f9c6d36e?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hifz",
    icon: "Award",
    titleEn: "Hifz-ul-Quran",
    titleUr: "حفظ القرآن الکریم",
    descEn: "A full-time curriculum guiding dedicated students through complete memorization of the Quran, with continuous revision assessments.",
    descUr: "مستقل اور پرجوش طلبہ کے لیے مکمل حفظ قرآن کا پروگرام، روزانہ سبق کی یاد دہانی اور پختگی کے امتحانات کے ساتھ۔",
    image: "https://images.unsplash.com/photo-1616149162985-71cd6c702008?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "urdu-edu",
    icon: "FileText",
    titleEn: "Urdu Education",
    titleUr: "اردو زبان و ادب",
    descEn: "Preserving cultural roots by offering deep literary grasp, formal reading, prose, poetry, and handwriting mastery of Urdu language.",
    descUr: "تہذیبی جڑوں کے تحفظ کے لیے اردو پڑھنا، خوش خطی، نثر و نظم اور اردو زبان و ادب میں مہارت حاصل کرنے کی جامع تعلیم۔",
    image: "https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "arabic",
    icon: "Languages",
    titleEn: "Arabic Language",
    titleUr: "عربی زبان و گرامر",
    descEn: "Grammar, syntax, conversation, and rich vocabulary designed to enable direct access and deep comprehension of Quranic texts.",
    descUr: "قرآنی عبارتوں کے فہم اور براہ راست مطالعے کے لیے عربی گرامر، قواعد، گفتگو اور ذخیرہ الفاظ کی تدریس۔",
    image: "https://images.unsplash.com/photo-1618083707368-b3823daa2726?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "islamic-studies",
    icon: "Compass",
    titleEn: "Islamic Studies",
    titleUr: "اسلامی فقہ و عقائد",
    descEn: "Foundational instruction in Islamic jurisprudence (Fiqh), theology (Aqeedah), prophetic biographies (Seerah), and historical events.",
    descUr: "اسلامی فقہ، بنیادی عقائد، سیرت النبی ﷺ اور اسلامی تاریخ کے اسباق پر مشتمل بنیادی دینی علوم کا نصاب۔",
    image: "https://images.unsplash.com/photo-1590076215667-8afbf377f8bc?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "moral-edu",
    icon: "HeartHandshake",
    titleEn: "Moral & Character Development",
    titleUr: "اخلاقی و روحانی تربیت",
    descEn: "Interactive workshops and daily activities dedicated to instilling honesty, high integrity, patience, civic sense, and deep empathy.",
    descUr: "روزمرہ اخلاقی رویوں، سچائی، امانت داری، ایثار، تحمل اور معاشرتی ذمہ داریوں سے روشناس کرانے کی عملی تربیت۔",
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=400&q=80"
  }
];

export const WHY_DONATE_ITEMS = [
  {
    id: "support-poor",
    titleEn: "Support Underprivileged & Poor Students",
    titleUr: "غریب اور محتاج طلباء کی کفالت",
    descEn: "Providing complete free tuition, dormitory beds, clothing, books, and three daily meals to orphans and needy kids from far-off villages.",
    descUr: "یتیم اور غریب طلباء کو مفت رہائش، لباس، کتابیں اور معیاری خوراک فراہم کر کے ان کے بہتر مستقبل کی ضمانت بنیں۔",
    icon: "Users"
  },
  {
    id: "build-edu",
    titleEn: "Build High-Quality Islamic Education",
    titleUr: "اسلامی تعلیم کے فروغ میں حصہ",
    descEn: "Enabling premium education to counter modern challenges, combining essential Islamic ethics with regular primary learning skills.",
    descUr: "جدید چیلنجوں کے مقابلے کے لیے جامع تعلیمی ڈھانچہ تیار کرنے اور بچوں کو دیندار شہری بنانے میں مدد کریں۔",
    icon: "BookOpen"
  },
  {
    id: "sponsor-books",
    titleEn: "Sponsor Books & Learning Materials",
    titleUr: "کتابوں اور تعلیمی مواد کا انتظام",
    descEn: "Covering copies of the Holy Quran, Hadith textbooks, school stationery, and interactive learning boards for every class roster.",
    descUr: "قرآن مجید کے نسخے، کتب احادیث اور تعلیمی اسٹیشنری فراہم کر کے علم کے چراغ فروزاں کرنے میں شرکت کریں۔",
    icon: "FileText"
  },
  {
    id: "support-teachers",
    titleEn: "Provide Teacher Honorariums",
    titleUr: "اساتذہ کے مشاہروں کی ادائیگی",
    descEn: "Supporting our dedicated Islamic scholars and linguists financially to allow them to focus fully on grooming students with peace of mind.",
    descUr: "دینی عالموں اور اساتذہ کے لیے مناسب مشاہرے کا انتظام کریں تاکہ وہ یکسوئی کے ساتھ طلبہ کی علمی آبیاری کر سکیں۔",
    icon: "Award"
  },
  {
    id: "maintenance",
    titleEn: "Help Maintenance & Construction",
    titleUr: "عمارت کی تعمیر و دیکھ بھال",
    descEn: "Supporting water filters, solar electricity, class fans, winter blankets, and ongoing extensions of classrooms and prayer halls.",
    descUr: "پینے کے صاف پانی، پنکھے، کمبل اور نئے کمروں کی تعمیر و مرمت کے تعمیری کاموں میں اپنا حصہ شامل کریں۔",
    icon: "Home"
  },
  {
    id: "sadaqah",
    titleEn: "Secure Sadaqah Jariyah Opportunity",
    titleUr: "دائمی صدقہ جاریہ کا موقع",
    descEn: "Investing in rewards that outlast death. Every letter read, memorized, and implemented by children will keep bringing blessings to you.",
    descUr: "ایسا نفع بخش سودا جو موت کے بعد بھی ختم نہیں ہوتا۔ بچوں کے تلاوت کردہ ہر ایک لفظ کا اجر مسلسل آپ کو ملتا رہے گا۔",
    icon: "Sparkles"
  }
];

export const STATS: StatItem[] = [
  {
    id: "students",
    value: 180,
    labelEn: "Active Students",
    labelUr: "زیرِ تعلیم طلباء",
    icon: "GraduationCap"
  },
  {
    id: "teachers",
    value: 12,
    labelEn: "Scholar Faculty",
    labelUr: "تجربہ کار اساتذہ",
    icon: "UserCheck"
  },
  {
    id: "graduates",
    value: 350,
    labelEn: "Quran Graduates",
    labelUr: "فارغ التحصیل طلباء",
    icon: "BookmarkCheck"
  },
  {
    id: "community",
    value: 1200,
    labelEn: "Supported Families",
    labelUr: "فیض یافتہ خاندان",
    icon: "Heart"
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    url: "https://images.unsplash.com/photo-1598133894002-3f13f9c6d36e?auto=format&fit=crop&w=600&q=80",
    titleEn: "Quran Nazra Class",
    titleUr: "کلاس ناظرہ قرآن",
    categoryEn: "Education",
    categoryUr: "تعلیم"
  },
  {
    id: "g2",
    url: "https://images.unsplash.com/photo-1590076215667-8afbf377f8bc?auto=format&fit=crop&w=600&q=80",
    titleEn: "Youth Learning Session",
    titleUr: "طلبہ مجلسِ علم",
    categoryEn: "Education",
    categoryUr: "تعلیم"
  },
  {
    id: "g3",
    url: "https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=600&q=80",
    titleEn: "Female Student Hijab Study",
    titleUr: "طالبات درس و کتابت",
    categoryEn: "Education",
    categoryUr: "تعلیم"
  },
  {
    id: "g4",
    url: "https://images.unsplash.com/photo-1618083707368-b3823daa2726?auto=format&fit=crop&w=600&q=80",
    titleEn: "Prayer Hall Focus",
    titleUr: "مسجد و تعلیم گاہ",
    categoryEn: "Spiritual",
    categoryUr: "روحانی"
  },
  {
    id: "g5",
    url: "https://images.unsplash.com/photo-1616149162985-71cd6c702008?auto=format&fit=crop&w=600&q=80",
    titleEn: "Young Boy Recitation",
    titleUr: "قرأت و تلاوتِ الٰہی",
    categoryEn: "Spiritual",
    categoryUr: "روحانی"
  },
  {
    id: "g6",
    url: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=600&q=80",
    titleEn: "Islamic Attire Modest Profile",
    titleUr: "اسلامی لباس و اخلاق",
    categoryEn: "Spiritual",
    categoryUr: "روحانی"
  },
  {
    id: "g7",
    url: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=600&q=80",
    titleEn: "Traditional Islamic Uniform",
    titleUr: "روایتی اسلامی وضع قطع",
    categoryEn: "Education",
    categoryUr: "تعلیم"
  },
  {
    id: "g8",
    url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80",
    titleEn: "Active Learning Circle",
    titleUr: "تعلیمی حلقہ و تدریس",
    categoryEn: "Education",
    categoryUr: "تعلیم"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    nameEn: "Hafiz Mohammed Ibrahim",
    nameUr: "حافظ محمد ابراہیم",
    roleEn: "Community Member & Local Shop owner",
    roleUr: "مقامی دکاندار و نمائندہ کمیٹی",
    quoteEn: "Darul Uloom is a shining beacon of truth in Haveri city. It accommodates children from impoverished background with such premium hospitality and respect. I personally witness their food quality and continuous growth.",
    quoteUr: "یہ ادارہ ہاویری شہر میں روشنی اور ہدایت کا مینار ہے۔ غریب گھرانوں کے بچوں کو جس عزت و احترام کے ساتھ رکھا جاتا ہے وہ لائق صد تحسین ہے۔ میں نے خود ان کا کھانا اور تعلیمی معیار نزدیک سے دیکھا ہے۔",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "t2",
    nameEn: "Maulana Abdul Rashid",
    nameUr: "مولانا عبد الرشید",
    roleEn: "Parent of Hifz Student",
    roleUr: "طالب علم کے سرپرست",
    quoteEn: "My youngest son graduated as a Hafiz last winter. The spiritual aura, polite and skilled teachers, and the structure of revision classes are unmatched. I am eternally grateful to the management.",
    quoteUr: "میرے سب سے چھوٹے بیٹے نے پچھلے سال یہیں سے حفظ قرآن مکمل کیا ہے۔ وہاں کا اخلاقی ماحول، شفیق اساتذہ اور تکرار کا نظام بے مثال ہے۔ میں دل سے انتظام کاروں کا شکر گزار ہوں۔",
    avatar: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "t3",
    nameEn: "Syed Ghouse Quadri",
    nameUr: "سید غوث قادری",
    roleEn: "Well Wisher",
    roleUr: "مخلص و حمایتی ممبر",
    quoteEn: "Securing moral grooming together with Quranic wisdom is crucial in this century. I send my monthly charity with full trust toward this registered secure portal. Truly exemplary.",
    quoteUr: "قرآنی تعلیم کے ساتھ تعلیمی و اخلاقی تربیت اس صدی کی بڑی ضرورت ہے۔ میں اپنی زکوٰۃ و صدقات مکمل اعتماد کے ساتھ اس رجسٹرڈ ادارے کو دیتا ہوں۔ واقعہ قابل تقلید کام ہو رہا ہے۔",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80"
  }
];
