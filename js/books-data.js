/* =========================================================
   js/books-data.js — قاعدة بيانات الكتب (محدّثة بالصفحات الدقيقة والأغلفة الأمامية)
   تُطبَّق كل القواعد (غلاف أمامي، زر تحميل واحد، واتساب بجملة جاهزة، دمج فصول المجاني في المدفوع)
   تلقائياً على هذا الكتاب وعلى أي كتاب يُضاف مستقبلاً.
   ========================================================= */

window.BOOKS_DATA = [
  {
    id: "computers-and-windows",
    coverImage: {
      ar: "images/covers/computers-and-windows-ar.png",
      en: "images/covers/computers-and-windows-en.png"
    },
    author: null, // يأخذ بياناتك تلقائياً من js/config.js

    ar: {
      title: "الحاسوب ونظام ويندوز من الصفر",
      subtitle: "الدليل التأسيسي المجاني + المرجع الشامل المدفوع",
      category: "الحاسوب وويندوز",
      level: "مبتدئ إلى متقدم",
      shortDesc:
        "كتاب واحد يجمع النسخة المجانية التعريفية بالأساسيات، والنسخة المدفوعة الشاملة التي تضم فصول الأساسيات بالإضافة إلى العتاد وويندوز والشبكات والحماية والصيانة.",
      fullDesc:
        "ابدأ بالنسخة المجانية لفهم دورة عمل الحاسوب والنظام الثنائي ومثلث الأداء وخطواتك الأولى في ويندوز، أو احصل مباشرة على النسخة المدفوعة الشاملة التي تجمع الفصول التأسيسية الكاملة مع الفصول المتقدمة والملاحق الجاهزة للطباعة.",

      freeEdition: {
        title: "كيف يعمل الحاسوب حقاً؟",
        subtitle: "النسخة المجانية للتعريف (مبتدئ من الصفر)",
        priceText: "مجاني",
        pages: "21 صفحة",
        pagesByLang: { ar: "21 صفحة", en: "22 صفحة" },
        desc: "دليل مصوّر مبسّط يكسر رهبة المصطلحات التقنية ويشرح الأساسيات بوضوح مع 5 مخططات توضيحية وأسئلة مراجعة بعد كل فصل.",
        files: {
          ar: "books/ar/How_Computers_Work_AR.pdf",
          en: "books/en/How_Computers_Work_EN.pdf"
        },
        highlights: [
          "شرح مبسّط مدعوم بـ 5 مخططات توضيحية عالية الدقة.",
          "حل نهائي للغز سرعة الإنترنت (Mbps مقابل MB/s) ومساحة الأقراص في ويندوز.",
          "مقارنة عملية بين HDD وSSD وأشهر 5 مفاهيم خاطئة في المواصفات.",
          "أهم 10 اختصارات يومية في ويندوز مع ملخص وأسئلة مراجعة."
        ],
        chapters: [
          {
            title: "الفصل الأول: رحلة المعلومة داخل الحاسوب (IPOS)",
            topics: [
              "دورة الإدخال والمعالجة والإخراج والتخزين مع مثال عملي خطوة بخطوة.",
              "الفرق بين العتاد والبرمجيات ونظام التشغيل وتشبيه مكتب العمل."
            ]
          },
          {
            title: "الفصل الثاني: لغة الحاسوب والنظام الثنائي ووحدات القياس",
            topics: [
              "البت والبايت (0 و1) وكيف تُرمَّز النصوص والصور والأصوات.",
              "وحدات القياس (KB–TB) والفرق بين Mbps وMB/s ولغز مساحة القرص."
            ]
          },
          {
            title: "الفصل الثالث: مثلث الأداء (المعالج، الرام، التخزين)",
            topics: [
              "النوى والتردد وقاعدة عنق الزجاجة ولماذا يبطئ الجهاز عند امتلاء الرام.",
              "مقارنة HDD وSSD وأشهر 5 مفاهيم خاطئة عند قراءة المواصفات."
            ]
          },
          {
            title: "الفصل الرابع: خطواتك الأولى الواثقة في ويندوز",
            topics: [
              "سطح المكتب وشريط المهام وقائمة ابدأ ومستكشف الملفات.",
              "امتدادات الملفات والأمان وأهم 10 اختصارات يومية."
            ]
          }
        ],
        previewTitle: "مقتطف من النسخة المجانية — تشبيه مكتب العمل",
        previewParagraphs: [
          "تخيّل أن حاسوبك عبارة عن مكتب عمل منظّم:",
          "• الموظف العبقري (المعالج — CPU): العقل الذي ينفّذ العمليات الحسابية والمنطقية.",
          "• سطح المكتب (الذاكرة العشوائية — RAM): الطاولة المؤقتة التي تُوضع عليها الملفات المفتوحة الآن.",
          "• خزانة الملفات (التخزين الدائم — SSD / HDD): الأرشيف الذي يحفظ ملفاتك وبرامجك بشكل دائم."
        ]
      },

      paidEdition: {
        title: "المرجع الشامل للحاسوب وويندوز",
        subtitle: "الإصدار الكامل (10 فصول شاملة + 3 ملاحق جاهزة للطباعة)",
        priceText: "$9",
        pages: "39 صفحة",
        includeFreeChapters: true, // يضمّ فصول النسخة المجانية تلقائياً داخل فهرس النسخة المدفوعة
        desc: "المرجع التطبيقي الكامل الذي يجمع فصول الأساسيات الأربعة كاملة، مضافاً إليها 6 فصول متقدمة في تشريح العتاد ومدير المهام والشبكات والحماية وحل الأعطال مع 3 ملاحق عملية.",
        highlights: [
          "يشمل جميع فصول النسخة المجانية (الفصول 1–4) + 6 فصول متقدمة (الفصول 5–10).",
          "دليل عملي لفحص أي لابتوب جديد أو مستعمل قبل الشراء خلال 5 دقائق.",
          "شرح تفصيلي لمدير المهام (Task Manager) وأهم 8 أوامر CMD آمنة.",
          "3 ملاحق جاهزة للطباعة: قاموس المصطلحات، قائمة فحص الشراء، وورقة الاختصارات."
        ],
        chapters: [
          {
            title: "الفصل الخامس: تشريح العتاد الداخلي بالتفصيل ودليل الشراء",
            topics: [
              "اللوحة الأم، أجيال وحروف المعالجات (U / P / H / HX)، والتبريد والمعجون الحراري.",
              "بطاقة الرسوميات المدمجة مقابل المنفصلة ومقارنة HDD وSATA SSD وM.2 NVMe.",
              "مزوّد الطاقة، تقرير صحة البطارية، ودليل فحص الشراء في 5 دقائق."
            ]
          },
          {
            title: "الفصل السادس: إتقان نظام ويندوز وتسريعه بحق",
            topics: [
              "الإعدادات (Settings) مقابل لوحة التحكم (Control Panel) وضبط الخصوصية وUAC.",
              "التثبيت الآمن والإزالة الكاملة، ضبط التحديثات، والتسريع بأدوات النظام الرسمية."
            ]
          },
          {
            title: "الفصل السابع: أدوات الفحص والمراقبة و8 أوامر CMD آمنة",
            topics: [
              "شرح كل تبويب في مدير المهام ومراقب الموارد ومعلومات النظام (msinfo32).",
              "خريطة اكتشاف عنق الزجاجة في دقيقتين + أهم 8 أوامر فحص آمنة في CMD."
            ]
          },
          {
            title: "الفصل الثامن: الشبكات والإنترنت للمبتدئين",
            topics: [
              "المودم والراوتر وWi-Fi مقابل Ethernet وشرح IP وDNS والبوابة الافتراضية والمنافذ.",
              "تشخيص مشاكل بطء أو انقطاع الإنترنت خطوة بخطوة بـ ipconfig وping."
            ]
          },
          {
            title: "الفصل التاسع: الحماية والأمن الرقمي وقاعدة النسخ الاحتياطي 3-2-1",
            topics: [
              "البرمجيات الخبيثة وبرامج الفدية والتصيّد الاحتيالي.",
              "ضبط Windows Security وجدار الحماية والمصادقة الثنائية (2FA) وقاعدة 3-2-1."
            ]
          },
          {
            title: "الفصل العاشر: الصيانة الدورية وحل الأعطال + 3 ملاحق جاهزة للطباعة",
            topics: [
              "جدول الصيانة الوقائية وحل الشاشة الزرقاء والتجمّد والحرارة وامتلاء قرص C:.",
              "الوضع الآمن ونقاط الاستعادة وReset PC + 3 ملاحق عملية جاهزة للطباعة."
            ]
          }
        ],
        previewTitle: "مقتطف من النسخة المدفوعة — اكتشاف مصدر البطء في دقيقتين",
        previewParagraphs: [
          "افتح مدير المهام بالاختصار (Ctrl + Shift + Esc) وانتقل إلى تبويب الأداء (Performance):",
          "• إذا قفز استخدام القرص (Disk) إلى 100% باستمرار، فالمشكلة غالباً قرص HDD قديم أو تحديث خلفي.",
          "• إذا تجاوزت الذاكرة (Memory) نسبة 90% باستمرار، قلّل برامج بدء التشغيل أو فكّر في ترقية الرام."
        ]
      }
    },

    en: {
      title: "Computers & Windows from Scratch",
      subtitle: "Free Starter Guide + Complete Paid Reference",
      category: "Computers & Windows",
      level: "Beginner to Advanced",
      shortDesc:
        "One complete book offering both the Free Starter Edition and the Complete Paid Reference—which includes all foundation chapters plus hardware, Windows, networking, security, and maintenance.",
      fullDesc:
        "Start with the Free Starter Edition to grasp how computers work (IPOS, binary, CPU/RAM/SSD, and Windows basics), or go straight for the Complete Paid Reference combining all foundation chapters with 6 deep-dive mastery chapters and 3 printable appendices.",

      freeEdition: {
        title: "How Computers Really Work",
        subtitle: "Free Starter Edition (Complete Beginner)",
        priceText: "Free",
        pages: "22 Pages",
        pagesByLang: { ar: "21 Pages", en: "22 Pages" },
        desc: "An illustrated beginner-friendly guide breaking down core concepts clearly with 5 high-res diagrams and self-check questions after every chapter.",
        files: {
          ar: "books/ar/How_Computers_Work_AR.pdf",
          en: "books/en/How_Computers_Work_EN.pdf"
        },
        highlights: [
          "Illustrated with 5 crisp, easy-to-read visual diagrams.",
          "Clears up Mbps vs. MB/s and why Windows shows less drive capacity.",
          "Practical HDD vs. SSD comparison plus the top 5 spec-sheet myths.",
          "Top 10 daily Windows shortcuts with chapter summaries and review questions."
        ],
        chapters: [
          {
            title: "Chapter 1: The Journey of Information (IPOS)",
            topics: [
              "Input, Processing, Output, and Storage with a step-by-step example.",
              "Hardware vs. Software vs. OS and the Office Desk analogy."
            ]
          },
          {
            title: "Chapter 2: Binary Language & Data Units",
            topics: [
              "Bits & Bytes (0 & 1) and how text, photos, and audio are encoded.",
              "KB–TB, Mbps vs. MB/s, and why Windows shows less drive space."
            ]
          },
          {
            title: "Chapter 3: The Performance Triangle (CPU, RAM, Storage)",
            topics: [
              "Cores, GHz, bottlenecks, and why RAM fills up.",
              "HDD vs. SSD comparison and 5 common beginner spec myths."
            ]
          },
          {
            title: "Chapter 4: Confident First Steps in Windows",
            topics: [
              "Desktop, Taskbar, Start Menu, and File Explorer organization.",
              "File extensions, safety tips, and the top 10 daily keyboard shortcuts."
            ]
          }
        ],
        previewTitle: "Free Edition Excerpt — The Office Desk Analogy",
        previewParagraphs: [
          "Think of your computer as a neat office:",
          "• The Worker (CPU): performs billions of calculations every second.",
          "• The Desk Surface (RAM): holds the active files you are using right now.",
          "• The Filing Cabinet (SSD / HDD): stores your OS, apps, and files permanently."
        ]
      },

      paidEdition: {
        title: "The Complete Computer & Windows Reference",
        subtitle: "Full Edition (All 10 Chapters + 3 Printable Appendices)",
        priceText: "$9",
        pages: "41 Pages",
        includeFreeChapters: true,
        desc: "Your complete all-in-one reference combining all 4 foundation chapters with 6 deep-dive chapters on hardware anatomy, Windows mastery, Task Manager, networking, security, and troubleshooting + 3 printable appendices.",
        highlights: [
          "Includes all 4 Free Edition chapters (Ch 1–4) + 6 advanced chapters (Ch 5–10).",
          "5-minute pre-purchase inspection guide for new or used laptops.",
          "Complete Task Manager walkthrough + 8 safe CMD diagnostic commands.",
          "3 printable sheets: Tech Glossary, Buying Checklist, and Shortcuts Cheat Sheet."
        ],
        chapters: [
          {
            title: "Chapter 5: Hardware Anatomy Deep Dive & Buying Guide",
            topics: [
              "Motherboards, CPU generations & suffixes (U/P/H/HX), cooling & thermal paste.",
              "Integrated vs. Dedicated GPUs and HDD vs. SATA SSD vs. M.2 NVMe.",
              "Desktop PSU, laptop battery report, and 5-minute pre-purchase inspection."
            ]
          },
          {
            title: "Chapter 6: Mastering Windows Settings & Real Speedups",
            topics: [
              "Settings vs. Control Panel, UAC permissions, and top privacy controls.",
              "Clean installs/uninstalls, smart updates, and built-in speed optimization."
            ]
          },
          {
            title: "Chapter 7: Pro Monitoring, Diagnostics & 8 Safe CMD Commands",
            topics: [
              "Every Task Manager tab, Resource Monitor, and System Information (msinfo32).",
              "2-minute bottleneck diagnostic map + 8 safe Command Prompt commands."
            ]
          },
          {
            title: "Chapter 8: Networking & Internet Fundamentals",
            topics: [
              "Modem, Router, Wi-Fi vs. Ethernet, IP, DNS, Default Gateway, and Ports.",
              "Step-by-step internet troubleshooting using ipconfig and ping."
            ]
          },
          {
            title: "Chapter 9: Digital Security & The 3-2-1 Backup Strategy",
            topics: [
              "Malware, Ransomware, Phishing, and Adware defenses.",
              "Windows Security, Firewall, 2FA, and the golden 3-2-1 backup routine."
            ]
          },
          {
            title: "Chapter 10: Maintenance, Troubleshooting & 3 Printable Appendices",
            topics: [
              "Preventive schedule plus fixes for BSOD, freezes, heat, full C:, audio & Wi-Fi.",
              "Safe Mode, System Restore, Reset this PC + 3 printable appendices."
            ]
          }
        ],
        previewTitle: "Paid Edition Excerpt — Find Bottlenecks in 2 Minutes",
        previewParagraphs: [
          "Press Ctrl + Shift + Esc to open Task Manager and select the Performance tab:",
          "• Constant 100% Disk usage usually points to an older HDD or heavy background update.",
          "• Memory above 90% means Windows is paging to disk — trim Startup apps or upgrade RAM."
        ]
      }
    }
  }
];
