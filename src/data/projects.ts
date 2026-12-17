export type ProjectCategory = "all" | "branding" | "ecommerce" | "ai" | "vfx";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: LocalizedText;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: LocalizedText;
  tags: { en: string[]; ar: string[] };
  year: string;
  client: string;
  location: LocalizedText;
  timeline: LocalizedText;
  image: string;
  featured: boolean;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  deliverables: { en: string[]; ar: string[] };
  metrics: ProjectMetric[];
  liveUrl?: string;
}

/**
 * WAKED® Portfolio Projects Data
 * --------------------------------------------------
 * Edit, reorder, or add new client case studies here.
 * Drop your project images into /public/images/ and reference them as "/images/your-file.jpg".
 */
export const PROJECTS: ProjectItem[] = [
  {
    slug: "dastol-food",
    title: "DASTOL FOOD",
    subtitle: {
      en: "Complete Brand Identity, Packaging System & Launch Visuals",
      ar: "هوية بصرية كاملة، تصميم تغليف، وحملة إطلاق تجارية",
    },
    category: "branding",
    categoryLabel: { en: "Branding & Packaging", ar: "الهوية البصرية والتغليف" },
    tags: {
      en: ["Brand Identity", "Packaging", "Art Direction"],
      ar: ["هوية بصرية", "تغليف فاخر", "إخراج فني"],
    },
    year: "2025",
    client: "Dastol Culinary Group",
    location: { en: "Istanbul / GCC Expansion", ar: "إسطنبول / التوسع للخليج" },
    timeline: { en: "3 Weeks", ar: "3 أسابيع" },
    image: "/images/work_dastol_food.jpg",
    featured: true,
    summary: {
      en: "Transformed a fast-casual gourmet burger concept into an unmistakable obsidian-and-crimson culinary brand engineered for high-margin delivery and franchise scale.",
      ar: "تحويل مفهوم مطعم برغر فاخر إلى علامة تجارية جريئة بالأسود والأحمر مصممة لرفع قيمة الطلب وتجهيز البراند للتوسع والفرانشايز.",
    },
    challenge: {
      en: "The food delivery market is saturated with loud, forgettable fast-food visuals. Dastol needed a bold architectural identity and custom packaging system that commands premium pricing from the first unboxing moment.",
      ar: "سوق المطاعم وتطبيقات التوصيل مزدحم بتصاميم تقليدية مكررة. احتاجت Dastol إلى هوية بصرية جريئة وتغليف استثنائي يفرض سعراً أعلى ويصنع انطباعاً فورياً من لحظة استلام الطلب.",
    },
    solution: {
      en: "We crafted a stark matte-black and crimson visual system spanning custom structural burger boxes, branded parchment, menu typography, social launch assets, and studio food art direction.",
      ar: "بنينا نظام هوية متكامل يجمع الأسود المطفي مع خطوط قرمزية دقيقة، يشمل تصميم علب التغليف المخصصة، ورق التقديم، خطوط القوائم، والتصوير الإعلاني الاحترافي للإطلاق.",
    },
    deliverables: {
      en: [
        "Brand Strategy & Positioning",
        "Logo & Monogram System",
        "Custom Structural Packaging",
        "Commercial Food Photography Direction",
        "Launch Campaign & Social Kit",
      ],
      ar: [
        "استراتيجية وتموضع العلامة التجارية",
        "الشعار ونظام المونوغرام",
        "تصميم التغليف والعلب المخصصة",
        "إخراج التصوير الإعلاني للمنتجات",
        "حزمة الإطلاق ومحتوى السوشيال ميديا",
      ],
    },
    metrics: [
      { value: "+42%", label: { en: "Avg. Order Value Lift", ar: "ارتفاع متوسط قيمة الطلب" } },
      { value: "3 WKS", label: { en: "Concept to Packaging", ar: "من الفكرة حتى التغليف" } },
      { value: "100%", label: { en: "Franchise-Ready Kit", ar: "جاهزية كاملة للتوسع" } },
    ],
  },
  {
    slug: "maison-noir",
    title: "MAISON NOIR",
    subtitle: {
      en: "Flagship E-Commerce Storefront, Brand System & Conversion Architecture",
      ar: "متجر إلكتروني فاخر، هوية بصرية، وهندسة تحويل ومبيعات",
    },
    category: "ecommerce",
    categoryLabel: { en: "E-Commerce & Branding", ar: "المتاجر الإلكترونية والبراندنغ" },
    tags: {
      en: ["E-Commerce Store", "UI/UX Design", "Brand Direction"],
      ar: ["متجر إلكتروني", "تصميم UI/UX", "إخراج براند"],
    },
    year: "2025",
    client: "Maison Noir Parfums",
    location: { en: "Dubai / Paris", ar: "دبي / باريس" },
    timeline: { en: "4 Weeks", ar: "4 أسابيع" },
    image: "/images/work_ecommerce_noir.jpg",
    featured: true,
    summary: {
      en: "End-to-end luxury fragrance brand identity and high-converting bilingual e-commerce storefront designed to turn paid social traffic into repeat high-ticket customers.",
      ar: "بناء هوية عطور فاخرة ومتجر إلكتروني ثنائي اللغة مصمم لتحويل زيارات الإعلانات إلى مبيعات مباشرة وعملاء متكررين بقيمة سلة عالية.",
    },
    challenge: {
      en: "Luxury fragrance buyers hesitate to purchase online when a store feels like a generic drop-shipping template. Maison Noir required an editorial digital flagship with zero checkout friction.",
      ar: "عميل العطور الفاخرة يتردد في الشراء أونلاين عندما يبدو المتجر كقالب تقليدي. احتاجت Maison Noir إلى متجر رقمي بمستوى دور العطور العالمية مع تجربة دفع سريعة وسلسة.",
    },
    solution: {
      en: "We unified 3D-inspired packaging art direction with a custom dark-editorial storefront, streamlined 2-step mobile checkout, scent-finder recommendations, and localized EN/AR shopping flows.",
      ar: "دمجنا التصوير الإخراجي الفاخر مع متجر مخصص بتصميم داكن راقٍ، وتجربة شراء على الجوال بخطوتين فقط، ونظام ترشيح العطور، ودعم كامل للغتين العربية والإنجليزية.",
    },
    deliverables: {
      en: [
        "Luxury E-Commerce Architecture",
        "Bilingual EN/AR Storefront UI/UX",
        "Product Photography & Packaging Direction",
        "Checkout & Funnel Optimization",
        "Performance & SEO Engineering",
      ],
      ar: [
        "هندسة وبناء المتجر الإلكتروني الفاخر",
        "تجربة تسوق ثنائية اللغة عربي/إنجليزي",
        "إخراج بصري للمنتجات والتغليف",
        "تحسين مسار الدفع ومعدل التحويل",
        "سرعة تحميل فائقة وتهيئة لمحركات البحث",
      ],
    },
    metrics: [
      { value: "3.8x", label: { en: "Conversion Rate Target", ar: "مضاعفة معدل التحويل" } },
      { value: "0.7s", label: { en: "Mobile Page Load", ar: "سرعة التحميل على الجوال" } },
      { value: "EN/AR", label: { en: "GCC & Global Ready", ar: "جاهز للخليج والعالم" } },
    ],
  },
  {
    slug: "kinetix-ai",
    title: "KINETIX AI",
    subtitle: {
      en: "Autonomous AI Workflow Engine & Custom Enterprise Operations Suite",
      ar: "منظومة ذكاء اصطناعي مخصصة وأتمتة عمليات الشركات",
    },
    category: "ai",
    categoryLabel: { en: "AI Systems & Automation", ar: "أنظمة الذكاء الاصطناعي" },
    tags: {
      en: ["AI Agents", "Workflow Automation", "Full-Stack Build"],
      ar: ["وكلاء AI", "أتمتة العمليات", "تطوير متكامل"],
    },
    year: "2026",
    client: "Kinetix Operations",
    location: { en: "London / Riyadh", ar: "لندن / الرياض" },
    timeline: { en: "3 Weeks", ar: "3 أسابيع" },
    image: "/images/work_ai_nexus.jpg",
    featured: true,
    summary: {
      en: "Designed and engineered a custom AI operations control layer that automates lead qualification, WhatsApp/CRM routing, and internal reporting in real time.",
      ar: "تصميم وتطوير نظام تشغيل بالذكاء الاصطناعي يؤتمت فرز العملاء، الرد الفوري وربط الـ CRM، وإصدار التقارير الداخلية لحظياً بدون تدخل يدوي.",
    },
    challenge: {
      en: "Sales and operations teams were losing hours daily manually qualifying inbound leads, copying data across tools, and replying too slowly to high-value inquiries.",
      ar: "كانت فرق المبيعات والتشغيل تضيع ساعات يومياً في فرز العملاء يدوياً ونقل البيانات بين الأدوات، مما يؤدي لتأخر الرد وخسارة الصفقات السريعة.",
    },
    solution: {
      en: "WAKED® architected a custom LLM-powered agent pipeline with a crisp operator dashboard, automated multi-channel intake (Web, WhatsApp, Email), and structured CRM synchronization.",
      ar: "بنينا في WAKED® سلسلة وكلاء ذكاء اصطناعي مخصصة مع لوحة تحكم دقيقة، تستقبل استفسارات الموقع وواتساب والإيميل وتصنّف العميل وتحجز المواعيد تلقائياً.",
    },
    deliverables: {
      en: [
        "Custom AI Agent Architecture",
        "WhatsApp, Email & CRM Integration",
        "Operator Control Interface",
        "Automated Lead Scoring & Routing",
        "Cloud Deployment & Monitoring",
      ],
      ar: [
        "هندسة وبناء وكلاء ذكاء اصطناعي مخصصين",
        "ربط واتساب والإيميل ونظام الـ CRM",
        "لوحة تحكم ومراقبة للعمليات",
        "تقييم وتوجيه تلقائي للعملاء المحتملين",
        "نشر سحابي ومراقبة مستمرة",
      ],
    },
    metrics: [
      { value: "-78%", label: { en: "Manual Ops Time Saved", ar: "توفير وقت العمل اليدوي" } },
      { value: "<15s", label: { en: "Lead Response Speed", ar: "سرعة الاستجابة للعميل" } },
      { value: "24/7", label: { en: "Autonomous Execution", ar: "تشغيل ذاتي على مدار الساعة" } },
    ],
  },
  {
    slug: "diicom-workspace",
    title: "DIICOM.IO",
    subtitle: {
      en: "Next-Gen Team Communication & Product UI/UX System",
      ar: "تصميم واجهات وتجربة مستخدم لمنصة تواصل وفرق عمل",
    },
    category: "ai",
    categoryLabel: { en: "UI/UX & Product Design", ar: "تصميم المنتجات و UI/UX" },
    tags: {
      en: ["SaaS UI/UX", "Design System", "Web App"],
      ar: ["واجهات SaaS", "نظام تصميم", "تطبيق ويب"],
    },
    year: "2025",
    client: "Diicom Technologies",
    location: { en: "Remote / Europe", ar: "أوروبا / عن بُعد" },
    timeline: { en: "4 Weeks", ar: "4 أسابيع" },
    image: "/images/work_diicom_app.jpg",
    featured: true,
    summary: {
      en: "A distraction-free dark-mode workspace and messaging product interface built for high-velocity engineering and creative teams with embedded AI summaries.",
      ar: "منصة تواصل وإدارة فرق بتصميم داكن فائق الوضوح موجهة لفرق التطوير والإبداع، مدعومة بملخصات ذكية وسرعة استخدام عالية.",
    },
    challenge: {
      en: "Existing team chat apps overwhelm power users with noisy chrome and cluttered sidebars. Diicom needed a precision-engineered interface that feels as fast as a native developer tool.",
      ar: "تطبيقات التواصل التقليدية تشتت الفرق بالازدحام البصري. احتاجت Diicom إلى واجهة دقيقة وسريعة تمنح المستخدم تركيزاً كاملاً دون تعقيد.",
    },
    solution: {
      en: "We designed a complete component architecture, keyboard-first navigation flows, dark-mode contrast tokens, code-block ergonomics, and live sprint activity panels.",
      ar: "صممنا نظام مكونات متكامل وتجربة تنقل سريعة، مع ضبط تباين الوضع الداكن، وعرض الأكواد والمحادثات، ولوحات متابعة النشاط الفوري للفرق.",
    },
    deliverables: {
      en: [
        "End-to-End Product UX Architecture",
        "Scalable Figma Component System",
        "Dark-Mode Design Tokens",
        "Interactive Prototypes",
        "Developer Handoff Specification",
      ],
      ar: [
        "هندسة تجربة المستخدم الكاملة للمنتج",
        "مكتبة مكونات قابلة للتوسع على Figma",
        "نظام ألوان وتباين احترافي للوضع الداكن",
        "نماذج تفاعلية جاهزة للاختبار",
        "توثيق دقيق لتسليم فريق التطوير",
      ],
    },
    metrics: [
      { value: "120+", label: { en: "Reusable UI Components", ar: "مكوّن واجهة قابل لإعادة الاستخدام" } },
      { value: "2.4x", label: { en: "Faster Task Navigation", ar: "تسريع الوصول للمهام" } },
      { value: "AA+", label: { en: "Contrast Accessibility", ar: "معايير وضوح وتباين عالية" } },
    ],
  },
  {
    slug: "valkyrie-chrono",
    title: "VALKYRIE CHRONO",
    subtitle: {
      en: "Commercial Film Direction, High-Impact Montage & VFX Campaign",
      ar: "إخراج إعلان تجاري، مونتاج سينمائي، ومؤثرات بصرية VFX",
    },
    category: "vfx",
    categoryLabel: { en: "Commercial Film & VFX", ar: "المونتاج والإعلانات و VFX" },
    tags: {
      en: ["Commercial Montage", "VFX & Compositing", "Color Grading"],
      ar: ["مونتاج تجاري", "مؤثرات بصرية VFX", "تلوين سينمائي"],
    },
    year: "2026",
    client: "Valkyrie Horology",
    location: { en: "Dubai / Geneva", ar: "دبي / جنيف" },
    timeline: { en: "2 Weeks", ar: "أسبوعان" },
    image: "/images/work_vfx_commercial.jpg",
    featured: true,
    summary: {
      en: "A razor-sharp luxury timepiece commercial combining high-contrast studio cinematography, precision sound design, laser VFX compositing, and multi-format paid ad cutdowns.",
      ar: "حملة إعلانية سينمائية لساعة فاخرة تجمع بين الإخراج البصري الداكن، المؤثرات البصرية الدقيقة VFX، تصميم الصوت، ومقاسات جاهزة لإعلانات السوشيال الممولة.",
    },
    challenge: {
      en: "Paid social feeds skip past static product photos in under a second. Valkyrie needed a cinematic hero film and punchy 15-second ad hooks that stop scrolls immediately.",
      ar: "الجمهور يتجاوز الصور التقليدية في أقل من ثانية. احتاجت العلامة إلى فيلم إعلاني سينمائي ومقاطع سريعة تخطف الانتباه من أول ثانيتين وترفع عائد الإعلانات.",
    },
    solution: {
      en: "We directed the visual pacing, built volumetric smoke and crimson laser VFX passes, graded for cinema-level obsidian depth, and delivered tailored 16:9, 9:16, and 1:1 performance ad cuts.",
      ar: "تولّينا المونتاج الإيقاعي، بناء المؤثرات البصرية والدخان والليزر، التلوين السينمائي الداكن، وتسليم نسخ متعددة المقاسات مهيأة للحملات الإعلانية المدفوعة.",
    },
    deliverables: {
      en: [
        "Hero 4K Commercial Film",
        "Custom VFX & Motion Compositing",
        "Sound Design & Rhythm Editing",
        "Cinema Color Grading",
        "Paid Social Ad Cutdowns (9:16 / 1:1)",
      ],
      ar: [
        "فيلم إعلاني رئيسي بدقة 4K",
        "مؤثرات بصرية ودمج احترافي VFX",
        "تصميم صوتي ومونتاج عالي الإيقاع",
        "تلوين سينمائي متقدم",
        "نسخ إعلانية مقصوصة للريلز والإعلانات",
      ],
    },
    metrics: [
      { value: "4K", label: { en: "Cinema Master Delivery", ar: "تسليم سينمائي بدقة 4K" } },
      { value: "+64%", label: { en: "3-Second Hook Retention", ar: "نسبة احتفاظ بأول 3 ثوانٍ" } },
      { value: "6 CUTS", label: { en: "Paid Media Formats", ar: "نسخ جاهزة لكل المنصات" } },
    ],
  },
  {
    slug: "vertex-power",
    title: "VERTEX POWER",
    subtitle: {
      en: "Industrial Brand Architecture, Hardware Identity & Digital Presence",
      ar: "هوية صناعية وتقنية متكاملة للمنتجات والأجهزة الحديثة",
    },
    category: "branding",
    categoryLabel: { en: "Industrial Branding", ar: "الهوية التقنية والصناعية" },
    tags: {
      en: ["Brand Architecture", "Industrial Identity", "Collateral"],
      ar: ["هندسة العلامة", "هوية صناعية", "مطبوعات فاخرة"],
    },
    year: "2025",
    client: "Vertex / ShlenPower Systems",
    location: { en: "Istanbul / DACH", ar: "إسطنبول / أوروبا" },
    timeline: { en: "3 Weeks", ar: "3 أسابيع" },
    image: "/images/work_shlenpower.jpg",
    featured: true,
    summary: {
      en: "A precision-driven hardware and power-systems identity crafted for B2B buyers, spanning industrial chassis markings, tactile embossed stationery, and digital guidelines.",
      ar: "هوية بصرية هندسية لقطاع الطاقة والأجهزة التقنية موجهة لعملاء الشركات B2B، تشمل تصميم العلامة على الأجهزة، المطبوعات المحفورة، ودليل الهوية الرقمية.",
    },
    challenge: {
      en: "Industrial and hardware companies often look dated and lose enterprise trust before a single sales call. The brand needed precision visual authority that signals engineering mastery.",
      ar: "شركات الأجهزة والتقنية الصناعية غالباً ما تخسر ثقة المستثمرين والعملاء بسبب هوية قديمة. كان الهدف بناء مظهر هندسي دقيق يعكس جودة المنتج فوراً.",
    },
    solution: {
      en: "Inspired by precision industrial design, we established a stark monochrome-and-crimson identity applied consistently across product engraving, executive stationery, and digital decks.",
      ar: "صممنا هوية صناعية صارمة بالأسود المعدني والخط القرمزي الدقيق، طُبّقت بتناسق كامل على هيكل الأجهزة، المطبوعات التنفيذية، والعروض التقديمية للشركات.",
    },
    deliverables: {
      en: [
        "Corporate Brand Identity",
        "Hardware & Product Marking Spec",
        "Executive Print & Stationery Suite",
        "Pitch Deck & B2B Collateral",
        "Complete Brand Book",
      ],
      ar: [
        "هوية بصرية مؤسسية كاملة",
        "مواصفات الطباعة والحفر على الأجهزة",
        "حزمة المطبوعات والبطاقات التنفيذية",
        "عروض تقديمية للمبيعات والشركات",
        "دليل هوية شامل للاستخدام",
      ],
    },
    metrics: [
      { value: "B2B", label: { en: "Enterprise Positioning", ar: "تموضع مؤسسي للشركات" } },
      { value: "40+", label: { en: "Brand Assets & Templates", ar: "أصل وقالب هوية جاهز" } },
      { value: "3 WKS", label: { en: "Full System Delivery", ar: "تسليم المنظومة بالكامل" } },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
