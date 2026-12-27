/* =========================================================
   js/books-data.js — قاعدة بيانات الكتب
   كل كتاب يظهر بأيقونة واحدة في الصفحة الرئيسية،
   وعند الضغط عليه تظهر النسخة المجانية والنسخة المدفوعة معاً باللغتين (عربي + إنجليزي).
   ========================================================= */

window.BOOKS_DATA = [
  {
    id: "computers-and-windows",
    coverTheme: "cover-navy", // cover-navy | cover-teal | cover-indigo | cover-slate
    languages: ["ar", "en"],
    author: null, // يأخذ بياناتك تلقائياً من js/config.js

    ar: {
      title: "الحاسوب ونظام ويندوز من الصفر",
      subtitle: "الدليل التأسيسي المجاني + المرجع الشامل المدفوع",
      category: "الحاسوب وويندوز",
      level: "مبتدئ إلى متقدم",
      shortDesc:
        "كتاب واحد بأيقونة واحدة يجمع النسخة المجانية للتعريف بالأساسيات، والنسخة المدفوعة الشاملة للعتاد وويندوز والشبكات والصيانة باللغتين العربية والإنجليزية.",
      fullDesc:
        "ابدأ بالنسخة المجانية لفهم دورة عمل الحاسوب والنظام الثنائي ومثلث الأداء وخطواتك الأولى في ويندوز، ثم انتقل إلى النسخة المدفوعة الشاملة لتتقن تشريح العتاد، مدير المهام، الشبكات، الحماية، وحل الأعطال خطوة بخطوة.",

      freeEdition: {
        title: "كيف يعمل الحاسوب حقاً؟",
        subtitle: "النسخة المجانية للتعريف (مبتدئ من الصفر)",
        priceText: "مجاني",
        pages: "30 صفحة",
        format: "PDF / Word",
        desc: "دليل مصوّر مبسّط يكسر رهبة المصطلحات التقنية ويشرح الأساسيات بوضوح مع 5 مخططات توضيحية وأسئلة مراجعة.",
        files: {
          ar: "books/ar/How_Computers_Work_AR.pdf",
          en: "books/en/How_Computers_Work_EN.pdf"
        },
        highlights: [
          "متوفر باللغتين العربية والإنجليزية مجاناً.",
          "مدعوم بـ 5 مخططات توضيحية عربية وإنجليزية.",
          "شرح لغز سرعة الإنترنت (Mbps مقابل MB/s) ومساحة الأقراص.",
          "أهم 10 اختصارات يومية في ويندوز."
        ],
        chapters: [
          {
            title: "مقدمة الكتاب: البداية الصحيحة",
            topics: [
              "لماذا يبدو الحاسوب معقّداً للمبتدئين؟",
              "كيف تستفيد من الدليل بأسرع وقت؟"
            ]
          },
          {
            title: "الفصل الأول: رحلة المعلومة داخل الحاسوب (IPOS)",
            topics: [
              "الإدخال، المعالجة، الإخراج، والتخزين مع مثال عملي.",
              "الفرق بين العتاد والبرمجيات ونظام التشغيل وتشبيه مكتب العمل."
            ]
          },
          {
            title: "الفصل الثاني: لغة الحاسوب والنظام الثنائي ووحدات القياس",
            topics: [
              "البت والبايت (0 و1) وكيف تُرمَّز النصوص والصور والأصوات.",
              "وحدات القياس (KB–TB) ولغز مساحة القرص في ويندوز."
            ]
          },
          {
            title: "الفصل الثالث: مثلث الأداء (المعالج، الرام، التخزين)",
            topics: [
              "النوى والتردد وقاعدة عنق الزجاجة ولماذا يبطئ الجهاز.",
              "مقارنة HDD وSSD وأشهر 5 مفاهيم خاطئة."
            ]
          },
          {
            title: "الفصل الرابع: خطواتك الأولى الواثقة في ويندوز",
            topics: [
              "سطح المكتب وشريط المهام وقائمة ابدأ ومستكشف الملفات.",
              "امتدادات الملفات وأهم 10 اختصارات يومية."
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
        subtitle: "النسخة المدفوعة الكاملة (العتاد • النظام • الشبكات • الصيانة)",
        priceText: "$9",
        pages: "140 صفحة",
        format: "PDF عالي الدقة",
        desc: "المرجع التطبيقي المفصّل الذي يغنيك عن التشتت: فحص الأجهزة قبل الشراء، مدير المهام، الشبكات، الحماية، وحل أشهر الأعطال مع 3 ملاحق عملية.",
        links: {
          ar: "https://example.com/pay/windows-guide-ar",
          en: "https://example.com/pay/windows-guide-en"
        },
        highlights: [
          "6 فصول تطبيقية معمّقة باللغتين العربية والإنجليزية.",
          "دليل فحص أي لابتوب جديد أو مستعمل قبل الشراء.",
          "شرح تفصيلي لمدير المهام (Task Manager) وأهم 8 أوامر CMD.",
          "3 ملاحق جاهزة للطباعة: قاموس المصطلحات، قائمة الشراء، وورقة الاختصارات."
        ],
        chapters: [
          {
            title: "الفصل الأول: تشريح العتاد الداخلي بالتفصيل",
            topics: [
              "اللوحة الأم، أجيال المعالجات، التبريد، وبطاقة الرسوميات.",
              "مقارنة HDD وSATA SSD وM.2 NVMe ودليل الشراء الذكي."
            ]
          },
          {
            title: "الفصل الثاني: إتقان نظام ويندوز وتسريعه بحق",
            topics: [
              "الإعدادات مقابل لوحة التحكم، الصلاحيات، والتحديثات.",
              "تسريع ويندوز بأدوات النظام الرسمية دون برامج وهمية."
            ]
          },
          {
            title: "الفصل الثالث: أدوات الفحص والمراقبة الاحترافية",
            topics: [
              "شرح كل تبويب في مدير المهام واكتشاف عنق الزجاجة في دقيقتين.",
              "مدخل عملي آمن لأهم 8 أوامر فحص في موجه الأوامر."
            ]
          },
          {
            title: "الفصل الرابع: الشبكات والإنترنت للمبتدئين",
            topics: [
              "الراوتر وIP وDNS والمنافذ وتشخيص مشاكل الاتصال."
            ]
          },
          {
            title: "الفصل الخامس: الحماية والأمن الرقمي والنسخ الاحتياطي",
            topics: [
              "ضبط Windows Security وجدار الحماية وقاعدة النسخ الاحتياطي 3-2-1."
            ]
          },
          {
            title: "الفصل السادس: الصيانة وحل الأعطال + 3 ملاحق عملية",
            topics: [
              "حل الشاشة الزرقاء وارتفاع الحرارة وامتلاء القرص C: والوضع الآمن.",
              "3 ملاحق جاهزة للطباعة."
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
      subtitle: "Free Starter Guide + Paid Complete Reference",
      category: "Computers & Windows",
      level: "Beginner to Advanced",
      shortDesc:
        "One unified book featuring both the Free Starter Edition and the Paid Complete Reference in Arabic & English.",
      fullDesc:
        "Start with the Free Edition to understand how computers work (IPOS, binary, CPU/RAM/SSD, and Windows basics), then upgrade to the Paid Complete Reference covering hardware anatomy, Task Manager, networking, security, and troubleshooting.",

      freeEdition: {
        title: "How Computers Really Work",
        subtitle: "Free Starter Edition (Complete Beginner)",
        priceText: "Free",
        pages: "30 Pages",
        format: "PDF / Word",
        desc: "An illustrated beginner-friendly guide breaking down core concepts with 5 clean diagrams and review questions.",
        files: {
          ar: "books/ar/How_Computers_Work_AR.pdf",
          en: "books/en/How_Computers_Work_EN.pdf"
        },
        highlights: [
          "Available for free in both Arabic and English.",
          "Includes 5 clear visual diagrams and comparison tables.",
          "Explains Mbps vs. MB/s and drive capacity math.",
          "Top 10 daily Windows keyboard shortcuts."
        ],
        chapters: [
          {
            title: "Introduction: Starting the Right Way",
            topics: ["Why computers feel complex at first", "How to use this guide effectively"]
          },
          {
            title: "Chapter 1: Journey of Information (IPOS)",
            topics: ["Input, Processing, Output, Storage", "Hardware vs. Software vs. OS & Office analogy"]
          },
          {
            title: "Chapter 2: Binary Language & Data Units",
            topics: ["Bits & Bytes (0 & 1) and encoding", "KB–TB, Mbps vs. MB/s, and Windows drive sizes"]
          },
          {
            title: "Chapter 3: Performance Triangle (CPU, RAM, Storage)",
            topics: ["Cores, GHz, bottlenecks, and RAM slowdown", "HDD vs. SSD and 5 common myths"]
          },
          {
            title: "Chapter 4: Confident First Steps in Windows",
            topics: ["Desktop, Taskbar, Start Menu, File Explorer", "File extensions & top 10 shortcuts"]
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
        subtitle: "Paid Complete Edition (Hardware • Windows • Networking • Maintenance)",
        priceText: "$9",
        pages: "140 Pages",
        format: "High-Res PDF",
        desc: "Your complete practical reference: pre-purchase laptop checks, Task Manager mastery, networking diagnostics, 3-2-1 backups, and troubleshooting + 3 printable appendices.",
        links: {
          ar: "https://example.com/pay/windows-guide-ar",
          en: "https://example.com/pay/windows-guide-en"
        },
        highlights: [
          "6 deep-dive practical chapters in Arabic & English.",
          "Pre-purchase inspection guide for new or used laptops.",
          "Complete Task Manager walkthrough + 8 safe CMD commands.",
          "3 printable sheets: Tech Glossary, Buying Checklist, and Shortcuts."
        ],
        chapters: [
          {
            title: "Chapter 1: Hardware Anatomy Deep Dive",
            topics: ["Motherboards, CPUs, cooling, GPUs", "HDD vs. SATA SSD vs. M.2 NVMe + buying checklist"]
          },
          {
            title: "Chapter 2: Mastering Windows Settings & Speed",
            topics: ["Settings vs. Control Panel & permissions", "Real optimization using built-in tools"]
          },
          {
            title: "Chapter 3: Pro Monitoring & Diagnostics",
            topics: ["Every Task Manager tab & spotting bottlenecks", "8 safe CMD diagnostic commands"]
          },
          {
            title: "Chapter 4: Networking & Internet Fundamentals",
            topics: ["Router, IP, DNS, Ports, and diagnosing drops"]
          },
          {
            title: "Chapter 5: Digital Security & 3-2-1 Backups",
            topics: ["Windows Security, Firewall, 2FA, and 3-2-1 backups"]
          },
          {
            title: "Chapter 6: Maintenance, Troubleshooting & 3 Appendices",
            topics: ["Fixing BSOD, overheating, freezes, full C: drive", "3 printable reference appendices"]
          }
        ],
        previewTitle: "Paid Edition Excerpt — Find Bottlenecks in 2 Minutes",
        previewParagraphs: [
          "Press Ctrl + Shift + Esc to open Task Manager and select the Performance tab:",
          "• Constant 100% Disk usage usually points to an older HDD or heavy background update.",
          "• Memory above 90% means Windows is paging to disk — disable unneeded Startup apps or upgrade RAM."
        ]
      }
    }
  }
];
