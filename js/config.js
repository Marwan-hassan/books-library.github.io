/* =========================================================
   js/config.js — إعدادات الموقع، بيانات المؤلف، وإعدادات الربط بجوجل والإيميل
   ========================================================= */

window.SITE_CONFIG = {
  defaultLang: "ar",
  copyrightYear: "2026",

  /* ---------------------------------------------------------
     إعدادات تسجيل الدخول الحقيقي (جوجل + أبل + البريد) عبر Firebase Authentication
     لتفعيل تسجيل الدخول الحقيقي بحساب جوجل (الاسم + الصورة الحقيقية) على GitHub Pages:
     1) أنشئ مشروعاً مجانياً على console.firebase.google.com
     2) فعّل Authentication -> Sign-in method -> Google و Email/Password (و Apple إذا لديك حساب مطور Apple)
     3) أضف نطاق GitHub Pages في Authorized domains
     4) الصق مفاتيح web app هنا (راجع ملف SETUP_AUTH.txt)
     --------------------------------------------------------- */
  firebaseConfig: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    appId: ""
  },

  /* اختياري: لإرسال رمز تحقق حقيقي (6 أرقام) إلى إيميل المستخدم عند إنشاء الحساب عبر EmailJS المجاني */
  emailJsOtp: {
    serviceId: "",
    templateId: "",
    publicKey: ""
  },

  /* يسمح بتجربة واجهة تسجيل الدخول وإنشاء الحساب محلياً على جهازك قبل ربط Firebase */
  allowLocalPreviewAuth: true,

  site: {
    ar: {
      name: "مكتبة الشرح المفصّل",
      tagline: "أدلة تقنية عملية من الصفر إلى الإتقان",
      brandMark: "م",
      heroBadge: "مكتبة رقمية عملية",
      heroTitle: "اصنع مهاراتك التقنية بخطوات عملية وواضحة",
      heroSubtitle:
        "مكتبة تجمع لك أدلة تطبيقية مرتّبة بعناية؛ تبدأ معك من الأساسيات مجاناً وتأخذك حتى الإتقان الكامل دون تعقيد أو حشو."
    },
    en: {
      name: "Clear Tech Library",
      tagline: "Practical Guides from Basics to Mastery",
      brandMark: "M",
      heroBadge: "Practical Digital Library",
      heroTitle: "Build Real Tech Skills with Clear, Hands-On Guides",
      heroSubtitle:
        "A curated library of practical books designed to take you from a free starter foundation to complete real-world mastery—without fluff or jargon."
    }
  },

  author: {
    name: {
      ar: "مروان حسن أبوعودة",
      en: "Marwan Hassan Abu Odeh"
    },
    role: {
      ar: "مؤلف وكاتب محتوى تقني وتعليمي",
      en: "Author & Technical Writer"
    },
    initials: {
      ar: "م",
      en: "M"
    },
    bio: {
      ar: "أعمل على إعداد كتب وأدلة تقنية مفصّلة تشرح أساسيات الحاسوب، نظام ويندوز، والبرمجة بأسلوب تدريجي بعيد عن التعقيد، مع أمثلة عملية ومخططات واضحة تسهّل التطبيق المباشر.",
      en: "I write detailed, beginner-friendly technical guides covering computer fundamentals, Windows mastery, and programming with clear diagrams and practical workflows."
    },
    phoneDisplay: "+970 598 388 216",
    whatsappNumber: "970598388216",
    email: "gaza.gaza.marwan@gmail.com"
  }
};
