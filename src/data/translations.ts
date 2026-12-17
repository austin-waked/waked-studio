export type Language = "en" | "ar";

export const TRANSLATIONS = {
  en: {
    nav: {
      home: "Home",
      work: "Work",
      services: "Services",
      studio: "Studio",
      contact: "Contact",
      menu: "MENU",
      close: "CLOSE",
      startProject: "Start a Project",
      businessInquiries: "// BUSINESS INQUIRIES //",
      directWhatsApp: "// DIRECT WHATSAPP //",
      bookCall: "Book a Strategy Call",
      hq: "// HEADQUARTERS //",
    },
    hero: {
      eyebrow: "// CREATIVE, E-COMMERCE & AI STUDIO //",
      headlineLine1: "We engineer brands,",
      headlineLine2: "stores & AI systems",
      headlineLine3: "that generate revenue.",
      capabilities: [
        "AI Solutions & Automation",
        "E-Commerce & Web Engineering",
        "Brand Identity & UI/UX",
        "Commercial Film & VFX",
      ],
      primaryCta: "Start a Project",
      secondaryCta: "Book a Call",
      stripTitle: "Built for ambitious founders & brands across GCC, Europe & Global markets.",
      sectors: ["E-COMMERCE", "AI SYSTEMS", "BRANDING", "FILM & VFX"],
    },
    aboutHome: {
      label: "// 01 — THE STUDIO //",
      watermark: "WAKED",
      statement:
        "Most companies hire five separate freelancers—a designer, a developer, a store builder, a video editor, and an AI consultant—and end up with a fractured brand that doesn't sell. WAKED® unifies all of it under one sharp studio.",
      pillars: [
        {
          title: "One Unified Studio",
          desc: "Brand, web, store, AI tools, and commercial video moving in one synchronized direction.",
        },
        {
          title: "Built to Convert",
          desc: "Every pixel, edit, and workflow is engineered to increase sales, leads, and brand authority.",
        },
        {
          title: "AI-Accelerated Speed",
          desc: "We deploy custom AI systems and modern pipelines to ship agency-grade work in weeks, not quarters.",
        },
        {
          title: "High-End Visual Craft",
          desc: "Luxury art direction, cinema-grade montage, and VFX that make your brand look unmistakable.",
        },
        {
          title: "Bilingual GCC & Global",
          desc: "Native Arabic and English brand execution tailored for both Gulf and international buyers.",
        },
        {
          title: "Direct Founder Access",
          desc: "No layers of junior account managers—you work directly with senior creative and technical execution.",
        },
      ],
      cta: "Explore the Studio",
    },
    services: {
      label: "// 02 — WHAT WE DO BEST //",
      title: "Four disciplines. One revenue engine.",
      subtitle:
        "Hire WAKED® for a single high-impact deliverable or combine all four to launch and scale an entire company.",
      startScope: "Start this scope",
      viewAll: "Explore All Services & Stack",
      items: [
        {
          num: "01",
          id: "ai",
          title: "AI Systems & Fast Solutions",
          summary:
            "Custom AI tools, internal workflow automation, WhatsApp/CRM AI agents, and rapid MVP engineering that save hours and close leads 24/7.",
          tags: ["Custom AI Tools", "Workflow Automation", "AI Sales Agents", "Rapid MVPs"],
        },
        {
          num: "02",
          id: "ecommerce",
          title: "E-Commerce, Web & UI/UX",
          summary:
            "Flagship online stores, Next.js web platforms, and precision SaaS/app interfaces engineered for speed, luxury positioning, and conversion.",
          tags: ["Online Stores", "Next.js & Web Apps", "UI/UX Design", "Conversion Funnels"],
        },
        {
          num: "03",
          id: "branding",
          title: "Brand Identity & Design Systems",
          summary:
            "Unmistakable visual identities, packaging, typography systems, and brand guidelines that let you charge premium prices from day one.",
          tags: ["Visual Identity", "Logo & Monogram", "Packaging", "Brand Guidelines"],
        },
        {
          num: "04",
          id: "vfx",
          title: "Commercial Video, Montage & VFX",
          summary:
            "High-retention commercial edits, product cinematography direction, CGI/VFX compositing, and paid-ad creatives built to stop the scroll.",
          tags: ["Commercial Montage", "VFX & Compositing", "Product Ads", "Color Grading"],
        },
      ],
    },
    work: {
      label: "// 03 — SELECTED WORK //",
      titleStart: "Selected",
      titleEnd: "WORK",
      subtitle: "High-craft executions across branding, e-commerce, AI systems, and commercial VFX.",
      viewFull: "View Full Portfolio",
      viewCase: "VIEW",
      filters: {
        all: "All Work",
        branding: "Branding",
        ecommerce: "E-Commerce",
        ai: "AI & UI/UX",
        vfx: "Film & VFX",
      },
      caseStudy: {
        backToWork: "Back to All Work",
        client: "Client",
        location: "Region",
        timeline: "Timeline",
        discipline: "Discipline",
        challenge: "The Challenge",
        solution: "Our Approach & Execution",
        deliverables: "Key Deliverables",
        impact: "Measured Impact",
        nextProject: "Next Case Study",
        ctaHeading: "Want results at this level for your brand?",
        ctaButton: "Start a Similar Project",
      },
    },
    engagement: {
      label: "// 04 — HOW WE WORK WITH COMPANIES //",
      title: "Clear scopes. Serious execution.",
      subtitle:
        "No bloated agency retainers or vague timelines. Pick the engagement structure that fits your stage.",
      popular: "MOST POPULAR",
      cta: "Request This Scope",
      tiers: [
        {
          code: "TIER 01",
          name: "Brand & Store Launch Sprint",
          duration: "2 – 4 Weeks",
          desc: "For founders launching or rebranding a serious business or e-commerce store that needs to sell immediately.",
          features: [
            "Complete Brand Identity & Guidelines",
            "High-Converting Store or Agency Website (EN/AR)",
            "Product Visual Direction & Launch Assets",
            "Analytics, SEO & Direct WhatsApp/Checkout Flow",
          ],
          featured: true,
        },
        {
          code: "TIER 02",
          name: "AI Tools & Product Engineering",
          duration: "2 – 4 Weeks",
          desc: "For companies looking to build custom AI tools, automate operations, or ship a sharp SaaS/app UI/UX.",
          features: [
            "Custom AI Agents & Workflow Automation",
            "Web App / SaaS Product UI/UX & Engineering",
            "CRM, WhatsApp & Internal API Integrations",
            "Deployment, Documentation & Team Handoff",
          ],
          featured: false,
        },
        {
          code: "TIER 03",
          name: "Full-Stack Creative Partner",
          duration: "Monthly Retainer",
          desc: "For growing brands that need an on-demand senior creative, video/VFX, web, and AI team every month.",
          features: [
            "Ongoing Commercial Reels, Montage & VFX Ads",
            "Continuous Store & Conversion Optimization",
            "New Campaign Landing Pages & Design Collateral",
            "Priority Direct Channel & Weekly Strategy Syncs",
          ],
          featured: false,
        },
      ],
    },
    process: {
      label: "// 05 — OUR PROCESS //",
      title: "Engineered from first call to launch.",
      steps: [
        {
          num: "01",
          title: "Audit & Revenue Strategy",
          desc: "We dissect your offer, audience, and bottlenecks to define the sharpest commercial angle before designing a single frame.",
        },
        {
          num: "02",
          title: "Art Direction & Architecture",
          desc: "Visual identity, UX flows, AI workflow blueprints, and storyboards locked in fast with zero guesswork.",
        },
        {
          num: "03",
          title: "Precision Production & Code",
          desc: "Clean production engineering, bespoke design systems, custom AI integration, and cinema-grade video/VFX execution.",
        },
        {
          num: "04",
          title: "Launch, Measure & Scale",
          desc: "Zero-friction deployment on Vercel/cloud, speed & SEO checks, and clear next-step optimization for real growth.",
        },
      ],
    },
    footer: {
      ctaPrefix: "Let’s Work",
      ctaWordStart: "T",
      ctaWordEnd: "gether",
      readyLabel: "// READY TO SCALE YOUR BRAND? //",
      bookCall: "Book a Strategy Call",
      whatsapp: "Chat on WhatsApp",
      whatsappDirect: "WhatsApp Direct ↗",
      tagline: "Full-stack creative, e-commerce, commercial VFX & AI studio.",
      pagesLabel: "// NAVIGATION //",
      contactLabel: "// DIRECT CONTACT //",
      copyright: "All rights reserved.",
      builtBy: "Engineered by WAKED® Studio",
    },
    aboutPage: {
      label: "// ABOUT WAKED® STUDIO //",
      headline: "Built for companies tired of average design and disconnected teams.",
      intro:
        "WAKED® is an independent multidisciplinary studio based in Istanbul, partnering with ambitious founders, e-commerce brands, and tech companies across the GCC, Europe, and worldwide.",
      storyLabel: "// WHY WAKED EXISTS //",
      storyP1:
        "Great businesses fail every day because their external presentation doesn't match the quality of what they built—or because their operations run on manual chaos instead of smart systems.",
      storyP2:
        "We bridge the gap between high-end visual craft (Brand Identity, UI/UX, Commercial Film & VFX) and hard technical execution (E-Commerce, Next.js Engineering, Custom AI Solutions). Everything is designed to look extraordinary and perform financially.",
      stats: [
        { value: "4-IN-1", label: "Brand, Web, AI & VFX Under One Roof" },
        { value: "EN / AR", label: "Native Bilingual Studio Execution" },
        { value: "2–4 WKS", label: "Typical Sprint-to-Launch Velocity" },
      ],
      principlesTitle: "Our Operating Principles",
      principles: [
        {
          num: "01",
          title: "Commercial Impact First",
          desc: "Aesthetics without revenue is art; aesthetics aligned with conversion is a weapon.",
        },
        {
          num: "02",
          title: "Zero Template Mediocrity",
          desc: "Every brand deserves custom architecture, unmistakable visual authority, and fast engineering.",
        },
        {
          num: "03",
          title: "Speed With Precision",
          desc: "We move with startup urgency while maintaining luxury-studio attention to typography, lighting, and code.",
        },
      ],
    },
    servicesPage: {
      label: "// CAPABILITIES & STACK //",
      headline: "Everything a modern company needs to look world-class and sell faster.",
      stackLabel: "// TOOLS & TECHNOLOGIES //",
      stackGroups: [
        {
          title: "AI & Engineering",
          items: ["Next.js / React / TypeScript", "LLM Agents & Custom Workflows", "API & CRM Automation", "Vercel & Cloud Infrastructure"],
        },
        {
          title: "E-Commerce & UI/UX",
          items: ["Custom Storefronts & Shopify", "Figma Design Systems", "Bilingual RTL/LTR UX", "Conversion & Speed Optimization"],
        },
        {
          title: "Brand, Film & VFX",
          items: ["Brand Identity & Packaging", "Commercial Montage & Editing", "After Effects / VFX / 3D", "Color Grading & Art Direction"],
        },
      ],
    },
    contactPage: {
      label: "// START A PROJECT //",
      headline: "Tell us what you're building.",
      subtext:
        "Fill out the brief below, book a direct strategy call on Cal.com, or message us straight on WhatsApp for a fast response.",
      directInfo: "// DIRECT CHANNELS //",
      bookCardTitle: "Prefer to talk directly?",
      bookCardDesc: "Lock in a focused 20-minute strategy call to map out scope, timeline, and budget.",
      bookCardBtn: "Book on Cal.com",
      whatsappBtn: "Instant WhatsApp",
      form: {
        servicesLabel: "What do you need?",
        budgetLabel: "Estimated Budget (USD)",
        budgets: ["$1.5k – $3k", "$3k – $7k", "$7k – $15k", "$15k+"],
        nameLabel: "Full Name *",
        namePlaceholder: "Your name",
        emailLabel: "Work Email *",
        emailPlaceholder: "you@company.com",
        companyLabel: "Company / Brand",
        companyPlaceholder: "Brand or company name (optional)",
        messageLabel: "Project Details *",
        messagePlaceholder: "Tell us about your goals, timeline, and what success looks like...",
        submit: "Send Project Brief",
        submitting: "Sending...",
        whatsappFallback: "Or send this brief via WhatsApp",
        successTitle: "Brief received.",
        successDesc:
          "Thank you — your project inquiry is logged. For the fastest reply, you can also open WhatsApp or book a call directly below.",
        errorMsg: "Please fill in your name, valid email, and project details.",
      },
      faqLabel: "// FREQUENT QUESTIONS //",
      faqTitle: "Straight answers before we start.",
      faqs: [
        {
          q: "Can WAKED® handle our entire launch—brand, store, ads, and AI automation?",
          a: "Yes. That is our core advantage. Instead of coordinating 4–5 disconnected freelancers, we build your brand identity, website/store, commercial launch videos/VFX, and AI lead automation as one cohesive system.",
        },
        {
          q: "How fast can you deliver a full website, store, or AI solution?",
          a: "Most flagship websites, brand sprints, and focused AI automation builds ship in 2 to 4 weeks. Complex multi-phase systems are broken into weekly milestones so you see live progress every week.",
        },
        {
          q: "Do you work with clients in the GCC, Europe, and worldwide?",
          a: "Yes. We operate from Istanbul and serve clients across Saudi Arabia, UAE, Qatar, Kuwait, Europe, and North America—with native bilingual Arabic and English execution.",
        },
        {
          q: "Will I own 100% of the code, domain, and brand files?",
          a: "100%. Unlike locked templates or closed builders, you receive full ownership of the codebase (deployed on your Vercel/GitHub), source design files, and final 4K video masters.",
        },
        {
          q: "How is pricing structured?",
          a: "Every engagement is scoped transparently upfront—either as a fixed-price sprint (for branding, stores, websites, or AI builds) or a monthly creative/growth retainer. Book a 20-minute call for an exact quote within 24 hours.",
        },
      ],
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      work: "الأعمال",
      services: "الخدمات",
      studio: "عن الاستوديو",
      contact: "تواصل معنا",
      menu: "القائمة",
      close: "إغلاق",
      startProject: "ابدأ مشروعك",
      businessInquiries: "// للاستفسارات والمشاريع //",
      directWhatsApp: "// واتساب مباشر //",
      bookCall: "احجز مكالمة استراتيجية",
      hq: "// المقر ونطاق العمل //",
    },
    hero: {
      eyebrow: "// استوديو إبداع، متاجر إلكترونية، وذكاء اصطناعي //",
      headlineLine1: "نبني هويات، متاجر،",
      headlineLine2: "وأنظمة ذكاء اصطناعي",
      headlineLine3: "تحقق مبيعات حقيقية.",
      capabilities: [
        "حلول وأدوات الذكاء الاصطناعي",
        "المتاجر الإلكترونية والويب",
        "الهوية البصرية و UI/UX",
        "الإعلانات والمونتاج و VFX",
      ],
      primaryCta: "ابدأ مشروعك الآن",
      secondaryCta: "احجز مكالمة",
      stripTitle: "نخدم رواد الأعمال والشركات الطموحة في الخليج، تركيا، والأسواق العالمية.",
      sectors: ["المتاجر الإلكترونية", "الذكاء الاصطناعي", "الهوية البصرية", "المونتاج و VFX"],
    },
    aboutHome: {
      label: "// 01 — عن WAKED® //",
      watermark: "WAKED",
      statement:
        "أغلب الشركات تتعامل مع 5 مستقلين منفصلين—مصمم، مبرمج، منشئ متاجر، مونتير، ومطور ذكاء اصطناعي—والنتيجة براند مشتّت لا يبيع. في WAKED® نجمع كل هذه القدرات تحت سقف واحد برؤية موحّدة.",
      pillars: [
        {
          title: "استوديو متكامل واحد",
          desc: "الهوية، الموقع، المتجر، أدوات الـ AI، والفيديو الإعلاني تعمل معاً بتناغم كامل.",
        },
        {
          title: "مصمم لجلب المبيعات",
          desc: "كل تفصيل بصري وكل سطر كود يُبنى لرفع التحويل وزيادة ثقة العميل وعائد المشروع.",
        },
        {
          title: "سرعة معززة بالذكاء الاصطناعي",
          desc: "نستخدم أنظمة ذكاء اصطناعي متقدمة لتسليم مشاريع بمستوى الوكالات العالمية خلال أسابيع.",
        },
        {
          title: "جودة بصرية استثنائية",
          desc: "إخراج فني فاخر، مونتاج سينمائي، ومؤثرات VFX تجعل علامتك التجارية لا تُنسى.",
        },
        {
          title: "تنفيذ احترافي بالعربية والإنجليزية",
          desc: "خبرة أصيلة بالسوق الخليجي والعربي إلى جانب معايير السوق الأوروبي والعالمي.",
        },
        {
          title: "تواصل مباشر وسريع",
          desc: "بدون وسطاء أو تعقيد—تعمل مباشرة مع الفريق المنفّذ من أول فكرة حتى الإطلاق.",
        },
      ],
      cta: "تعرّف على الاستوديو",
    },
    services: {
      label: "// 02 — خدماتنا الأساسية //",
      title: "أربعة تخصصات. محرّك نمو واحد.",
      subtitle:
        "تعاقد مع WAKED® على خدمة محددة عالية الأثر، أو اجمعها معاً لإطلاق وتوسيع شركتك بالكامل.",
      startScope: "اطلب هذه الخدمة",
      viewAll: "استعرض كل الخدمات والتقنيات",
      items: [
        {
          num: "01",
          id: "ai",
          title: "أنظمة وحلول الذكاء الاصطناعي",
          summary:
            "تطوير أدوات AI مخصصة، أتمتة عمليات الشركات، وكلاء مبيعات وخدمة عملاء على واتساب والويب، وبناء منتجات أولية سريعة MVP.",
          tags: ["أدوات AI مخصصة", "أتمتة العمليات", "وكلاء واتساب و CRM", "تطوير سريع"],
        },
        {
          num: "02",
          id: "ecommerce",
          title: "المتاجر الإلكترونية والويب و UI/UX",
          summary:
            "بناء متاجر إلكترونية فاخرة، مواقع شركات فائقة السرعة، وتصميم واجهات تطبيقات ومنصات SaaS تركز على التحويل والمبيعات.",
          tags: ["متاجر إلكترونية", "تطوير Next.js", "تصميم UI/UX", "رفع معدل التحويل"],
        },
        {
          num: "03",
          id: "branding",
          title: "الهوية البصرية وأنظمة التصميم",
          summary:
            "بناء هويات تجارية قوية، شعارات، تصميم تغليف فاخر، وأدلة هوية كاملة ترفع القيمة السوقية لعلامتك من اليوم الأول.",
          tags: ["هوية بصرية كاملة", "الشعار والخطوط", "تصميم التغليف", "دليل العلامة"],
        },
        {
          num: "04",
          id: "vfx",
          title: "الإعلانات التجارية والمونتاج و VFX",
          summary:
            "إخراج ومونتاج إعلانات تجارية تخطف الانتباه، مؤثرات بصرية متقدمة VFX، تلوين سينمائي، ومقاطع عالية الأداء للحملات الممولة.",
          tags: ["مونتاج إعلاني", "مؤثرات بصرية VFX", "تصوير وإخراج", "تلوين سينمائي"],
        },
      ],
    },
    work: {
      label: "// 03 — أعمال مختارة //",
      titleStart: "أعمالنا",
      titleEnd: "المختارة",
      subtitle: "مشاريع عالية الجودة في الهوية البصرية، المتاجر الإلكترونية، الذكاء الاصطناعي، والإعلانات.",
      viewFull: "عرض كامل الأعمال",
      viewCase: "عرض",
      filters: {
        all: "الكل",
        branding: "الهوية البصرية",
        ecommerce: "المتاجر والويب",
        ai: "الذكاء الاصطناعي و UI/UX",
        vfx: "المونتاج و VFX",
      },
      caseStudy: {
        backToWork: "العودة لكل الأعمال",
        client: "العميل",
        location: "السوق",
        timeline: "مدة التنفيذ",
        discipline: "التخصص",
        challenge: "التحدي",
        solution: "الحل والتنفيذ",
        deliverables: "المخرجات الرئيسية",
        impact: "النتائج والأثر",
        nextProject: "المشروع التالي",
        ctaHeading: "تريد مستوى تنفيذ مشابه لعلامتك التجارية؟",
        ctaButton: "ابدأ مشروعاً مشابهاً",
      },
    },
    engagement: {
      label: "// 04 — باقات العمل مع الشركات //",
      title: "نطاق عمل واضح. تنفيذ جاد.",
      subtitle: "بدون التزامات مبهمة أو مماطلة. اختر نموذج التعاون الأنسب لمرحلة شركتك.",
      popular: "الأكثر طلباً",
      cta: "اطلب هذا النطاق",
      tiers: [
        {
          code: "الباقة 01",
          name: "إطلاق البراند والمتجر الإلكتروني",
          duration: "2 – 4 أسابيع",
          desc: "لرواد الأعمال والشركات التي تريد إطلاق أو تجديد هويتها ومتجرها/موقعها بشكل احترافي جاهز للبيع فوراً.",
          features: [
            "هوية بصرية كاملة ودليل استخدام العلامة",
            "متجر إلكتروني أو موقع شركة سريع (عربي/إنجليزي)",
            "توجيه بصري ومواد إطلاق إعلانية جاهزة",
            "ربط التحليلات والـ SEO والواتساب ومسار الدفع",
          ],
          featured: true,
        },
        {
          code: "الباقة 02",
          name: "بناء أدوات AI والمنتجات الرقمية",
          duration: "2 – 4 أسابيع",
          desc: "للشركات التي تريد أتمتة عملها بالذكاء الاصطناعي أو تصميم وتطوير تطبيق ويب أو منصة SaaS.",
          features: [
            "بناء وكلاء ذكاء اصطناعي وأتمتة المهام المتكررة",
            "تصميم UI/UX وتطوير كامل لمنصات وتطبيقات الويب",
            "ربط الـ CRM وواتساب وواجهات الـ API",
            "نشر سحابي وتوثيق وتسليم كامل للفريق",
          ],
          featured: false,
        },
        {
          code: "الباقة 03",
          name: "شريكك الإبداعي والتقني الشهري",
          duration: "اشتراك شهري",
          desc: "للعلامات النامية التي تحتاج فريقاً دائماً للمونتاج والإعلانات وVFX وتطوير المتجر والـ AI شهرياً.",
          features: [
            "إنتاج مستمر لإعلانات الفيديو والمونتاج و VFX",
            "تحسين متواصل للمتجر ومعدل التحويل والمبيعات",
            "صفحات هبوط وتصاميم حملات موسمية جديدة",
            "تواصل مباشر أولوية قصوى واجتماعات متابعة أسبوعية",
          ],
          featured: false,
        },
      ],
    },
    process: {
      label: "// 05 — منهجية العمل //",
      title: "خطوات دقيقة من أول مكالمة حتى الإطلاق.",
      steps: [
        {
          num: "01",
          title: "التحليل واستراتيجية العائد",
          desc: "نفهم منتجك وسوقك ومنافسينك لنحدد الزاوية الأقوى التي تجلب عملاء قبل البدء بأي تصميم.",
        },
        {
          num: "02",
          title: "التوجه الفني والهندسة",
          desc: "نعتمد الهوية البصرية، مسار المستخدم، مخطط الـ AI أو السيناريو بوضوح تام وبدون عشوائية.",
        },
        {
          num: "03",
          title: "الإنتاج والبرمجة الدقيقة",
          desc: "كود نظيف فائق السرعة، تصاميم مخصصة، ربط ذكاء اصطناعي، وإنتاج فيديو وVFX بجودة سينمائية.",
        },
        {
          num: "04",
          title: "الإطلاق والقياس والتوسع",
          desc: "رفع احترافي، اختبار السرعة والـ SEO على كل الأجهزة، وخطة واضحة لمضاعفة النتائج.",
        },
      ],
    },
    footer: {
      ctaPrefix: "لنعمل معاً",
      ctaWordStart: "",
      ctaWordEnd: "",
      readyLabel: "// جاهز لنقل شركتك للمستوى التالي؟ //",
      bookCall: "احجز مكالمة استراتيجية",
      whatsapp: "تواصل عبر واتساب",
      whatsappDirect: "واتساب مباشر ↗",
      tagline: "استوديو متكامل للهوية البصرية، المتاجر، الإعلانات وVFX، وحلول الذكاء الاصطناعي.",
      pagesLabel: "// الروابط //",
      contactLabel: "// تواصل مباشر //",
      copyright: "جميع الحقوق محفوظة.",
      builtBy: "تطوير وهندسة استوديو WAKED®",
    },
    aboutPage: {
      label: "// عن استوديو WAKED® //",
      headline: "تأسسنا للشركات التي سئمت من التصاميم العادية والفرق المشتتة.",
      intro:
        "WAKED® هو استوديو إبداعي وتقني مستقل مقره إسطنبول، نتعاون مع رواد الأعمال والمتاجر والشركات في الخليج، أوروبا، ومختلف أنحاء العالم.",
      storyLabel: "// لماذا WAKED®؟ //",
      storyP1:
        "الكثير من المشاريع القوية تخسر مبيعاتها يومياً لأن مظهرها الخارجي لا يعكس جودة ما تقدمه—أو لأن عملياتها ما زالت تُدار يدوياً ببطء بدل أنظمة ذكية.",
      storyP2:
        "نحن نجمع بين الإتقان البصري العالي (الهوية البصرية، UI/UX، الإعلانات والمونتاج وVFX) وبين التنفيذ التقني الصلب (المتاجر الإلكترونية، هندسة الويب، وأدوات الذكاء الاصطناعي). كل مشروع نبنيه مصمم ليبهر العين ويحقق عوائد مالية ملموسة.",
      stats: [
        { value: "4 في 1", label: "الهوية والويب والـ AI والـ VFX بمكان واحد" },
        { value: "عربي / EN", label: "تنفيذ احترافي أصيل باللغتين" },
        { value: "2–4 أسابيع", label: "متوسط سرعة الإطلاق للمشاريع" },
      ],
      principlesTitle: "مبادئ عملنا",
      principles: [
        {
          num: "01",
          title: "النتيجة التجارية أولاً",
          desc: "الجمال بدون مبيعات مجرد فن؛ أما الجمال المصمم للتحويل فهو ميزة تنافسية حقيقية.",
        },
        {
          num: "02",
          title: "لا للقوالب المكررة",
          desc: "كل علامة تجارية تستحق حضوراً فريداً وكوداً نظيفاً وسريعاً يفرض احترام السوق.",
        },
        {
          num: "03",
          title: "سرعة مع دقة متناهية",
          desc: "نعمل بسرعة الشركات الناشئة مع الحفاظ على دقة الاستوديوهات الفاخرة في كل تفصيل.",
        },
      ],
    },
    servicesPage: {
      label: "// القدرات والتقنيات //",
      headline: "كل ما تحتاجه الشركة الحديثة لتظهر بمستوى عالمي وتبيع أسرع.",
      stackLabel: "// الأدوات والتقنيات //",
      stackGroups: [
        {
          title: "الذكاء الاصطناعي والبرمجة",
          items: ["Next.js / React / TypeScript", "وكلاء AI وأتمتة مخصصة", "ربط الأنظمة و CRM وواتساب", "بنية سحابية سريعة على Vercel"],
        },
        {
          title: "المتاجر الإلكترونية و UI/UX",
          items: ["متاجر مخصصة و Shopify", "أنظمة تصميم Figma احترافية", "واجهات عربي/إنجليزي RTL و LTR", "تحسين السرعة ومعدل التحويل"],
        },
        {
          title: "الهوية البصرية والمونتاج و VFX",
          items: ["الهوية البصرية والتغليف", "المونتاج التجاري والإعلانات", "After Effects / VFX / 3D", "التلوين السينمائي والإخراج الفني"],
        },
      ],
    },
    contactPage: {
      label: "// ابدأ مشروعك //",
      headline: "أخبرنا عن مشروعك القادم.",
      subtext:
        "املأ تفاصيل مشروعك أدناه، أو احجز مكالمة مباشرة عبر Cal.com، أو راسلنا فوراً على واتساب لأسرع استجابة.",
      directInfo: "// قنوات التواصل المباشر //",
      bookCardTitle: "تفضّل مكالمة مباشرة؟",
      bookCardDesc: "احجز مكالمة استراتيجية مدتها 20 دقيقة لتحديد نطاق العمل والمدة والتكلفة بوضوح.",
      bookCardBtn: "احجز عبر Cal.com",
      whatsappBtn: "تواصل واتساب فوري",
      form: {
        servicesLabel: "ما الخدمات التي تحتاجها؟",
        budgetLabel: "الميزانية التقديرية (بالدولار)",
        budgets: ["$1.5k – $3k", "$3k – $7k", "$7k – $15k", "$15k+"],
        nameLabel: "الاسم الكامل *",
        namePlaceholder: "اكتب اسمك",
        emailLabel: "البريد الإلكتروني *",
        emailPlaceholder: "you@company.com",
        companyLabel: "اسم الشركة أو البراند",
        companyPlaceholder: "اسم شركتك أو متجرك (اختياري)",
        messageLabel: "تفاصيل المشروع *",
        messagePlaceholder: "أخبرنا عن هدفك، الموعد المتوقع، وما الذي تريد تحقيقه...",
        submit: "إرسال تفاصيل المشروع",
        submitting: "جارٍ الإرسال...",
        whatsappFallback: "أو أرسل هذا الملخص مباشرة عبر واتساب",
        successTitle: "تم استلام طلبك بنجاح.",
        successDesc:
          "شكراً لتواصلك — تم تسجيل تفاصيل مشروعك. لأسرع رد مباشر، يمكنك أيضاً فتح المحادثة عبر واتساب أو حجز مكالمة أدناه.",
        errorMsg: "يرجى إدخال الاسم وبريد إلكتروني صحيح وتفاصيل المشروع.",
      },
      faqLabel: "// أسئلة شائعة //",
      faqTitle: "إجابات واضحة قبل أن نبدأ.",
      faqs: [
        {
          q: "هل تتولى WAKED® الإطلاق بالكامل—الهوية والمتجر والإعلانات وأدوات الـ AI؟",
          a: "نعم، وهذه أقوى ميزة لدينا. بدل تشتيت جهدك بين 4 أو 5 مستقلين، نبني لك الهوية البصرية، المتجر أو الموقع، فيديوهات الإطلاق والـ VFX، وأتمتة المبيعات بالذكاء الاصطناعي كمنظومة واحدة متناغمة.",
        },
        {
          q: "كم يستغرق تنفيذ موقع أو متجر إلكتروني أو نظام AI؟",
          a: "معظم المواقع والمتاجر وباقات الهوية وأنظمة الأتمتة تُسلّم خلال 2 إلى 4 أسابيع، مع تقسيم العمل لمراحل أسبوعية واضحة لتتابع التقدم أولاً بأول.",
        },
        {
          q: "هل تعملون مع شركات في الخليج وأوروبا والعالم؟",
          a: "نعم، مقرنا في إسطنبول ونعمل مع عملاء في السعودية والإمارات وقطر والكويت وأوروبا وأمريكا، مع إتقان كامل للغتين العربية والإنجليزية.",
        },
        {
          q: "هل أمتلك 100% من الكود والدومين وملفات الهوية؟",
          a: "نعم بالكامل. على عكس المنصات المغلقة، تستلم ملكية كاملة للكود المصدري (مرفوع على حسابك في GitHub وVercel)، وملفات التصميم الأصلية، ونسخ الفيديو النهائية بدقة 4K.",
        },
        {
          q: "كيف يتم تحديد الأسعار والتكلفة؟",
          a: "التسعير واضح وشفاف مسبقاً—إما بعقد مشروع ثابت السعر حسب النطاق، أو باشتراك شهري للشراكة الإبداعية المستمرة. احجز مكالمة 20 دقيقة وستصلك تسعيرة مفصّلة خلال 24 ساعة.",
        },
      ],
    },
  },
} as const;
