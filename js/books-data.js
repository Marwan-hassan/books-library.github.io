/* =========================================================
   js/books-data.js — قاعدة بيانات الكتب (الإصدار الفاخر المصوّر — 12 فصلاً + 19 لوحة 3D)
   ========================================================= */

window.BOOKS_DATA = [
  {
    id: "computers-and-windows",
    coverImage: {
      ar: "images/covers/computers-and-windows-ar.png",
      en: "images/covers/computers-and-windows-en.png"
    },
    author: null,

    ar: {
      title: "الحاسوب ونظام ويندوز من الصفر",
      subtitle: "الدليل التأسيسي المصوّر الفاخر + الموسوعة الشاملة المدفوعة (19 لوحة 3D)",
      category: "الحاسوب وويندوز",
      level: "مبتدئ إلى محترف",
      shortDesc:
        "كتاب واحد يجمع الإصدار المجاني التأسيسي المصوّر (7 لوحات 3D)، والإصدار المدفوع الفاخر الشامل الذي يضم 12 فصلاً و19 لوحة 3D تشمل تركيب كل قطعة وتثبيت ويندوز.",
      fullDesc:
        "ابدأ بالإصدار المجاني المصوّر الفاخر لفهم دورة عمل الحاسوب والعتاد والمنافذ والنظام الثنائي ومثلث الأداء وأساسيات ويندوز، أو اقتنِ مباشرة الإصدار الكامل الفاخر (12 فصلاً + 19 لوحة ثلاثية الأبعاد + 4 ملاحق للطباعة) الذي يعلّمك تركيب كل قطعة في الحاسوب واللابتوب، وضبط BIOS/UEFI، وتثبيت ويندوز من فلاشة USB، والشبكات، والأمن، وحل 10 أعطال يومية.",

      freeEdition: {
        title: "كيف يعمل الحاسوب حقاً؟ (الإصدار الفاخر)",
        subtitle: "الدليل التأسيسي المصوّر للمبتدئين من الصفر",
        priceText: "مجاني",
        pages: "21 صفحة",
        pagesByLang: { ar: "21 صفحة", en: "21 صفحة" },
        desc: "دليل عربي فاخر التصميم مدعوم بـ 7 لوحات ثلاثية الأبعاد عالية الدقة للعتاد واللوحة الأم والمنافذ والتخزين ومستكشف الملفات، مع 3 مخططات تأسيسية وتمارين محلولة بعد كل فصل.",
        files: {
          ar: "books/ar/How_Computers_Work_AR.pdf",
          en: "books/en/How_Computers_Work_EN.pdf"
        },
        highlights: [
          "تصميم فاخر مع 7 لوحات 3D عالية الدقة (المكونات الداخلية، اللوحة الأم، المنافذ، المعالج والرام، التخزين، GPU/PSU، ومستكشف الملفات).",
          "حل نهائي للغز سرعة الإنترنت (Mbps مقابل MB/s) ولغز سعة القرص في ويندوز.",
          "مقارنة بصرية دقيقة بين HDD وSATA SSD وM.2 NVMe وأشهر 5 خدع في المواصفات.",
          "أهم 12 اختصاراً يومياً في ويندوز + أسئلة مراجعة بإجاباتها النموذجية بعد كل فصل."
        ],
        chapters: [
          {
            title: "الفصل الأول: رحلة المعلومة داخل الحاسوب وتشريح العتاد والمنافذ",
            topics: [
              "دورة الإدخال والمعالجة والإخراج والتخزين (IPOS) مع مثال تطبيقي كامل.",
              "لوحة المكونات الداخلية 3D، ولوحة اللوحة الأم، وتشبيه مكتب العمل، ولوحة دليل المنافذ."
            ]
          },
          {
            title: "الفصل الثاني: لغة الحاسوب والنظام الثنائي والترميز ووحدات القياس",
            topics: [
              "الترانزستور والبت والبايت (0 و1) وكيف تُرمَّز النصوص والصور والأصوات والفيديو.",
              "وحدات القياس (KB–TB) والفرق بين Mbps وMB/s ولغز مساحة القرص في ويندوز."
            ]
          },
          {
            title: "الفصل الثالث: مثلث الأداء (المعالج، الرام، التخزين، وكرت الشاشة)",
            topics: [
              "النوى والتردد وعنق الزجاجة + لوحة المعالج والرام والتبريد (DIMM مقابل SO-DIMM).",
              "لوحة مقارنة HDD وSATA SSD وM.2 NVMe + لوحة GPU/PSU وتدفق الهواء + أشهر 5 خدع."
            ]
          },
          {
            title: "الفصل الرابع: خطواتك الأولى الواثقة في ويندوز ومستكشف الملفات",
            topics: [
              "خريطة الواجهة وخيارات الطاقة الصحيحة + لوحة مستكشف الملفات وتنظيف النظام.",
              "أمان امتدادات الملفات، أهم 12 اختصاراً يومياً، وعادات التنظيم الذهبية."
            ]
          }
        ],
        previewTitle: "مقتطف من الإصدار التأسيسي الفاخر — كيف تميّز سرعة منفذ الـ USB من لونه؟",
        previewParagraphs: [
          "• USB 2.0 (لسان أسود): سرعة قديمة مناسبة للفأرة ولوحة المفاتيح والطابعة فقط.",
          "• USB 3.0 / 3.2 (لسان أزرق أو رمز SS): أسرع بعشر مرات وأكثر — استخدمه دائماً لنقل الملفات الكبيرة وفلاشة تثبيت ويندوز.",
          "• USB-C مع رمز البرق (⚡ Thunderbolt): ينقل البيانات بسرعة فائقة، ويشحن اللابتوب، ويُخرج صورة 4K عبر كابل واحد!"
        ]
      },

      paidEdition: {
        title: "المرجع الشامل للحاسوب وويندوز (الإصدار الفاخر)",
        subtitle: "الموسوعة الكاملة (12 فصلاً + 19 لوحة 3D + 4 ملاحق جاهزة للطباعة)",
        priceText: "$9",
        pages: "60 صفحة",
        includeFreeChapters: true,
        desc: "الموسوعة التطبيقية الفاخرة التي تجمع الفصول التأسيسية الأربعة مع 8 فصول متقدمة مدعومة بـ 19 لوحة ثلاثية الأبعاد تشمل تركيب كل قطعة في الحاسوب واللابتوب، وضبط BIOS/UEFI، وتثبيت ويندوز من فلاشة USB، والشبكات، والأمن، والصيانة.",
        highlights: [
          "يشمل جميع فصول النسخة المجانية (الفصول 1–4) + 8 فصول متقدمة ومصوّرة (الفصول 5–12).",
          "فصل كامل مصوّر بـ 5 لوحات 3D لتركيب كل قطعة في الـ PC (المعالج، الرام، NVMe، كرت الشاشة، وكابلات الطاقة) + فصل لترقية اللابتوب بأمان.",
          "فصل كامل لضبط BIOS/UEFI وتثبيت ويندوز النظيف من فلاشة USB عبر Rufus.",
          "4 ملاحق جاهزة للطباعة: قاموس 40 مصطلحاً، بطاقة شراء لابتوب (14 بنداً)، قائمة فحص تجميع PC، وورقة الاختصارات والأوامر."
        ],
        chapters: [
          {
            title: "الفصل الخامس: تشريح العتاد الداخلي ودليل الشراء الذكي",
            topics: [
              "أحجام اللوحات الأم (ATX/mATX/ITX)، وفك شيفرة معالجات Intel Core/Ultra وAMD Ryzen.",
              "DDR4 مقابل DDR5، اختيار GPU وPSU 80 Plus، فحص البطارية، و4 حالات شراء واقعية."
            ]
          },
          {
            title: "الفصل السادس: الدليل العملي المصوّر لتركيب كل قطعة في الحاسوب المكتبي",
            topics: [
              "الوقاية من الكهرباء الساكنة (ESD) + 5 لوحات 3D لتركيب المعالج والمبرد، الرام Dual Channel، وM.2 NVMe وSATA SSD.",
              "تركيب بطاقة الرسوميات (GPU)، وتوصيل كل كابلات مزوّد الطاقة وأزرار الصندوق الأمامية."
            ]
          },
          {
            title: "الفصل السابع: تشريح وترقية وصيانة اللابتوب بأمان تام",
            topics: [
              "لوحة تشريح اللابتوب 3D + القاعدة الذهبية لفصل البطارية وتفريغ الشحنة قبل لمس أي قطعة.",
              "خطوات ترقية رام SO-DIMM، ترقية M.2 NVMe، وتنظيف المراوح والأنابيب النحاسية بأمان."
            ]
          },
          {
            title: "الفصل الثامن: إعدادات BIOS / UEFI وتثبيت ويندوز النظيف من فلاشة USB",
            topics: [
              "مفاتيح BIOS وBoot Menu لكل الشركات + لوحة UEFI لتفعيل XMP/EXPO وSecure Boot وTPM 2.0.",
              "لوحة تثبيت ويندوز 3D: تجهيز الفلاشة عبر Rufus بنظام GPT/UEFI، التقسيم النظيف، والتعريفات."
            ]
          },
          {
            title: "الفصل التاسع: إتقان إعدادات ويندوز، الخصوصية، وخطة التسريع بـ 10 خطوات",
            topics: [
              "12 اختصاراً فورياً في Win+R، ضبط UAC والخصوصية، مدير الحزم Winget، وإدارة التحديثات.",
              "خطة التسريع الحقيقية بـ 10 خطوات رسمية دون أي برامج وهمية."
            ]
          },
          {
            title: "الفصل العاشر: الفحص الاحترافي، مدير المهام، و12 أمر CMD آمن",
            topics: [
              "لوحة مدير المهام 3D + تشخيص 6 سيناريوهات اختناق واقعية + أدوات resmon وmsinfo32 وperfmon /rel.",
              "شرح تفصيلي لـ 12 أمر CMD رسمي وآمن مع الناتج المتوقع لكل أمر."
            ]
          },
          {
            title: "الفصل الحادي عشر: الشبكات والإنترنت المنزلي وتشخيص الأعطال وتأمين الراوتر",
            topics: [
              "لوحة الشبكات 3D + مقارنة Wi-Fi 2.4/5/6 GHz مقابل Ethernet + تغيير DNS في 30 ثانية.",
              "تشخيص 7 أعطال شبكة شائعة + 7 خطوات إلزامية لتأمين الراوتر المنزلي."
            ]
          },
          {
            title: "الفصل الثاني عشر: الأمن الرقمي، قاعدة 3–2–1، الصيانة، وحل 10 أعطال + 4 ملاحق",
            topics: [
              "لوحة الحماية والنسخ 3–2–1 + ضبط Windows Security و2FA وBitLocker وVirusTotal.",
              "لوحة الصيانة والإنقاذ + حلول 10 أعطال ويندوز شائعة + Safe Mode وSystem Restore + 4 ملاحق للطباعة."
            ]
          }
        ],
        previewTitle: "مقتطف من الإصدار الفاخر — أشهر خطأ عند تشغيل الحاسوب المكتبي لأول مرة",
        previewParagraphs: [
          "بعد إنهاء تركيب جميع القطع والضغط على زر التشغيل، قد تدور المراوح وتبقى الشاشة سوداء! قبل القلق افحص 3 نقاط فورية:",
          "1) تأكّد أن كابل الشاشة (HDMI/DisplayPort) موصول في منافذ كرت الشاشة المنفصل السفلية لا في اللوحة الأم.",
          "2) تأكّد أن كابل طاقة المعالج (8-Pin CPU) وكابل كرت الشاشة (PCIe) مضغوطان بالكامل.",
          "3) افحص شرائح الرام وتأكّد من سماع «طقة» إغلاق الأقفال الجانبية بالكامل."
        ]
      }
    },

    en: {
      title: "Computers & Windows from Scratch",
      subtitle: "Luxury Illustrated Starter Guide + Complete Paid Encyclopedia (19 3D Plates)",
      category: "Computers & Windows",
      level: "Beginner to Pro",
      shortDesc:
        "One complete book combining the Luxury Free Starter Edition (7 3D plates) and the Complete Paid Encyclopedia featuring 12 chapters and 19 3D plates including step-by-step installation of every PC & laptop part.",
      fullDesc:
        "Start with the Luxury Free Starter Edition (7 high-res 3D plates covering hardware, motherboard, ports, storage, and File Explorer), or get the Complete Paid Encyclopedia (12 Chapters + 19 3D Plates + 4 Printable Appendices) teaching you to install every PC & laptop component, configure BIOS/UEFI, clean-install Windows via Rufus, harden your network & security, and fix 10 real Windows failures.",

      freeEdition: {
        title: "How Computers Really Work (Luxury Edition)",
        subtitle: "Luxury Illustrated Starter Guide from Scratch",
        priceText: "Free",
        pages: "21 Pages",
        pagesByLang: { ar: "21 Pages", en: "21 Pages" },
        desc: "A luxury illustrated beginner's guide packed with 7 crisp 3D hardware & system plates, 3 conceptual diagrams, and solved review exercises after every chapter.",
        files: {
          ar: "books/ar/How_Computers_Work_AR.pdf",
          en: "books/en/How_Computers_Work_EN.pdf"
        },
        highlights: [
          "Luxury design featuring 7 high-res 3D plates (Internal Hardware, Motherboard, Ports, CPU/RAM, Storage, GPU/PSU, and File Explorer).",
          "Permanently clears up Mbps vs. MB/s and why Windows displays less drive capacity.",
          "Visual comparison of HDD vs. SATA SSD vs. M.2 NVMe plus the top 5 spec-sheet myths.",
          "Top 12 daily Windows shortcuts plus solved review Q&A at the end of every chapter."
        ],
        chapters: [
          {
            title: "Chapter 1: Journey of Information, Hardware &amp; External Ports",
            topics: [
              "The 4-stage IPOS cycle with a step-by-step real-world photo editing walkthrough.",
              "3D Internal Hardware Overview, 3D Motherboard Map, Office Desk analogy &amp; 3D Ports Guide."
            ]
          },
          {
            title: "Chapter 2: Binary Language, Encoding &amp; Data Measurement",
            topics: [
              "Transistors, Bits &amp; Bytes (0 &amp; 1) and how text, photos, audio &amp; video are encoded.",
              "KB–TB units, Mbps vs. MB/s divide-by-8 rule, and Base-1000 vs. Base-1024 drive sizes."
            ]
          },
          {
            title: "Chapter 3: The Performance Triangle (CPU, RAM, Storage &amp; GPU)",
            topics: [
              "Cores, GHz, Bottlenecks + 3D CPU/RAM/Cooling plate (DIMM vs. SO-DIMM).",
              "3D HDD/SATA/NVMe comparison + 3D GPU/PSU/Airflow plate + Top 5 spec myths."
            ]
          },
          {
            title: "Chapter 4: Confident First Steps in Windows &amp; File Explorer",
            topics: [
              "Core interface &amp; Power options + 3D File Explorer &amp; Disk Cleanup plate.",
              "Unmasking hidden file extensions for security + Top 12 daily keyboard shortcuts."
            ]
          }
        ],
        previewTitle: "Luxury Starter Excerpt — Reading USB Port Speeds by Color",
        previewParagraphs: [
          "• Black USB-A (USB 2.0): Legacy speed—ideal for mice, keyboards, and printers.",
          "• Blue/Teal USB-A or 'SS' icon (USB 3.0 / 3.2): 10x+ faster—always use for external drives and Windows USB installers.",
          "• USB-C with Lightning Bolt (⚡ Thunderbolt): Up to 40 Gbps data, laptop charging, and 4K displays through one cable!"
        ]
      },

      paidEdition: {
        title: "The Complete Computer &amp; Windows Reference (Luxury Edition)",
        subtitle: "Complete Encyclopedia (12 Chapters + 19 3D Plates + 4 Printable Appendices)",
        priceText: "$9",
        pages: "59 Pages",
        includeFreeChapters: true,
        desc: "Your flagship illustrated technical manual combining all 4 foundation chapters with 8 deep-dive mastery chapters and 19 full-color 3D plates—covering installing every desktop & laptop part, UEFI BIOS, Rufus USB Windows setup, networking, security, and 10 failure playbooks.",
        highlights: [
          "Includes all 4 Free Edition chapters (Ch 1–4) + 8 expanded mastery chapters (Ch 5–12).",
          "Complete PC Building chapter with 5 dedicated 3D installation plates (CPU, RAM, NVMe/SATA, GPU &amp; PSU wiring) + Safe Laptop Upgrade chapter.",
          "Full UEFI BIOS &amp; Clean Windows USB Installation guide using Rufus (GPT/UEFI).",
          "4 Printable Appendices: 40-Term Glossary, 14-Point Laptop Buying Sheet, 12-Point PC Build Checklist, and Master Shortcuts/CMD Cheat Sheet."
        ],
        chapters: [
          {
            title: "Chapter 5: Hardware Anatomy Deep Dive &amp; Smart Buying Guide",
            topics: [
              "Motherboard form factors (ATX/mATX/ITX) and decoding Intel Core/Ultra &amp; AMD Ryzen.",
              "DDR4 vs. DDR5, GPU/PSU 80 Plus sizing, battery reports &amp; 4 real buyer case studies."
            ]
          },
          {
            title: "Chapter 6: Step-by-Step Illustrated Guide to Installing Every PC Part",
            topics: [
              "ESD safety + 5 3D installation plates: CPU &amp; cooler, RAM Dual Channel, M.2 NVMe &amp; SATA SSD.",
              "GPU mounting, complete PSU cable wiring (24-Pin, 8-Pin CPU, PCIe, SATA) &amp; front panel."
            ]
          },
          {
            title: "Chapter 7: Safe Laptop Disassembly, RAM/NVMe Upgrades &amp; Care",
            topics: [
              "3D Laptop Upgrade plate + Golden Rule #1: disconnecting the battery &amp; draining capacitors.",
              "Upgrading SO-DIMM RAM, swapping M.2 NVMe SSDs, and safe fan &amp; heatsink cleaning."
            ]
          },
          {
            title: "Chapter 8: UEFI BIOS Settings &amp; Clean Windows USB Installation",
            topics: [
              "BIOS &amp; Boot Menu keys by brand + 3D UEFI plate (XMP/EXPO, Secure Boot &amp; TPM 2.0).",
              "3D Rufus USB install guide: GPT/UEFI flashing, clean SSD partitioning &amp; official drivers."
            ]
          },
          {
            title: "Chapter 9: Mastering Windows Settings, Privacy &amp; 10-Step Speed Plan",
            topics: [
              "12 instant Win+R shortcuts, UAC &amp; privacy hardening, Winget &amp; smart Windows Updates.",
              "Official 10-step Windows speed optimization plan without fake booster apps."
            ]
          },
          {
            title: "Chapter 10: Pro Monitoring, Task Manager &amp; 12 Safe CMD Commands",
            topics: [
              "3D Task Manager plate + 6 real bottleneck scenarios + resmon, msinfo32 &amp; perfmon /rel.",
              "12 safe, official Command Prompt commands with expected outputs and use cases."
            ]
          },
          {
            title: "Chapter 11: Home Networking, Outage Diagnostics &amp; Router Security",
            topics: [
              "3D Networking plate + Wi-Fi 2.4/5/6 GHz vs. Ethernet + 30-second DNS switch.",
              "7 real internet failure fixes + 7 mandatory steps to harden your home router."
            ]
          },
          {
            title: "Chapter 12: Digital Security, 3–2–1 Backups, Maintenance &amp; 10 Fixes + 4 Appendices",
            topics: [
              "3D Security &amp; 3–2–1 Backup plate + Windows Security, Bitwarden, 2FA, VirusTotal &amp; BitLocker.",
              "3D Maintenance plate + 10 Windows failure playbooks + Safe Mode/Restore + 4 printable sheets."
            ]
          }
        ],
        previewTitle: "Luxury Edition Excerpt — The #1 First-Boot PC Building Mistake",
        previewParagraphs: [
          "Fans spin after building your PC, yet the monitor says 'No Signal'? Check these 3 items immediately:",
          "1) Plug HDMI/DisplayPort into your dedicated Graphics Card (lower rear)—not the upper motherboard ports.",
          "2) Confirm both 8-Pin CPU power and PCIe GPU power cables are fully clicked in.",
          "3) Reseat your RAM sticks firmly until the side latches snap shut."
        ]
      }
    }
  }
];
