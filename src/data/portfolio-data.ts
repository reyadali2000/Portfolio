export type Locale = "en" | "ar";
export type ProjectCategory = "All" | "Full-Stack" | "Back-End" | "Mobile";

export interface SkillItem {
  id: string;
  name: string;
  nameAr: string;
  accent: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  roleAr: string;
  company: string;
  companyAr: string;
  period: string;
  bullets: string[];
  bulletsAr: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  shortName: string;
  shortNameAr: string;
  brandTitle: string;
  title: string;
  titleAr: string;
  category: Exclude<ProjectCategory, "All">;
  categoryEyebrow: string;
  categoryEyebrowAr: string;
  categoryLabelAr: string;
  domainPill: string;
  capabilities: string;
  capabilitiesAr: string;
  subtitle: string;
  subtitleAr: string;
  description: string;
  descriptionAr: string;
  highlights: string[];
  highlightsAr: string[];
  stack: string[];
  visualType: "ess" | "hotel" | "honey" | "quality";
  images: string[];
  repoUrl?: string;
  liveUrl?: string;
  isPrivate: boolean;
}

export interface CertificationItem {
  title: string;
  titleAr: string;
  provider: string;
  period?: string;
}

export const PROFILE = {
  initials: "RA",
  nameEn: "Reyadh Al-Sabahi",
  fullNameEn: "Reyadh Ali Mohammed Al-Sabahi",
  nameAr: "رياض الصباحي",
  fullNameAr: "رياض علي محمد الصباحي",
  roleEn: "Full-Stack Developer",
  roleAr: "مطور برمجيات متكامل (Full-Stack)",
  specialization: "ASP.NET Core • Next.js • Flutter",
  githubUrl: "https://github.com/reyadali2000",
  githubHandle: "github.com/reyadali2000",
  email: "riadalsbahy72@gmail.com",
  phone: "+967777306393",
  phoneDisplay: "+967 777 306 393",
  whatsappUrl: "https://wa.me/967777306393",
  linkedinUrl: "",
  cvPath: "",
};

export const UI_COPY = {
  en: {
    nav: {
      home: "Home",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      cta: "WhatsApp",
    },
    hero: {
      available: "Available To Work",
      summary:
        "Full-Stack Developer with a B.Sc. in Information Technology from Saba University. Specialized in architecting scalable ASP.NET Core (C#) & SQL Server back-ends, modern Next.js & TypeScript dashboards, and cross-platform Flutter & Firebase mobile apps.",
      primaryCta: "Explore Projects",
      secondaryCta: "GitHub Profile",
      contactCta: "Contact Me",
      codeComment: "// Full-Stack Architecture Profile",
    },
    skills: {
      heading: "Technical Skills",
      subtitle: "Technologies, frameworks, and infrastructure I build with",
    },
    experience: {
      eyebrow: "Career & Academic Path",
      heading: "Experience & Education",
      subtitle: "Delivering production web, mobile, and enterprise back-end systems",
      educationTitle: "Education",
      degree: "Bachelor of Science in Information Technology (IT)",
      university: "Saba University",
      eduPeriod: "2020 – 2024",
      certsTitle: "Certifications & Courses",
      languagesTitle: "Languages",
      languages: [
        { name: "Arabic", level: "Native" },
        { name: "English", level: "Proficient" },
        { name: "Chinese", level: "Beginner" },
      ],
    },
    projects: {
      eyebrow: "Selected Work",
      edition: "VOL. 01—08",
      headingLead: "From idea to ",
      headingAccent: "working product.",
      subtitle:
        "Platforms, e-commerce stores, and mobile apps. Ideas turned into real experiences, in every detail.",
      headerCta: "All work on GitHub",
      chooseLabel: "Choose Experience",
      stageTopLabel: "Inside the Project",
      stageHint: "Details worth a closer look",
      stageBadgeTitle: "Full-Stack Experience",
      mobileMockLabel: "WEB & MOBILE",
      actionLink: "Details make the difference",
      footerQuote: "Clear idea. Crafted design. Working experience.",
      footerLink: "The work speaks",
      totalSuffix: "projects",
      privateBadge: "Private System",
      repoLabel: "View Source",
      liveLabel: "Live Preview",
      zoomLabel: "Enlarge",
      highlightsLabel: "Key Engineering Highlights",
      categories: {
        All: "All",
        "Full-Stack": "Full-Stack",
        "Back-End": "Back-End",
        Mobile: "Mobile",
      },
    },
    contact: {
      heading: "Get in touch",
      subtitle: "Have a web, mobile, or enterprise API project in mind? Reach out via email, WhatsApp, or the form below.",
      nameLabel: "Your Name",
      namePlaceholder: "Enter your name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your project, timeline, or requirements...",
      submit: "Send via Email",
      sentTitle: "Email draft opened!",
      sentBody:
        "Your default mail app has been triggered with your message to riadalsbahy72@gmail.com. You can also reach me instantly on WhatsApp.",
      directLinks: "Direct Contact",
      whatsappAction: "Chat on WhatsApp",
    },
    footer: {
      credit: "Designed & developed for Reyadh Ali Mohammed Al-Sabahi",
      scrollTop: "Scroll to top",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      skills: "المهارات",
      experience: "الخبرات",
      projects: "المشاريع",
      contact: "تواصل",
      cta: "واتساب",
    },
    hero: {
      available: "متاح للعمل والمشاريع",
      summary:
        "مطور برمجيات متكامل (Full-Stack) حاصل على بكالوريوس تقنية المعلومات من جامعة سبأ. متخصص في بناء خدمات الخلفية القابلة للتوسع بـ ASP.NET Core وSQL Server، ولوحات التحكم الحديثة بـ Next.js وTypeScript، وتطبيقات الجوال متعددة المنصات بـ Flutter وFirebase.",
      primaryCta: "استعراض المشاريع",
      secondaryCta: "حساب GitHub",
      contactCta: "تواصل معي",
      codeComment: "// ملف المطور المتكامل",
    },
    skills: {
      heading: "المهارات التقنية",
      subtitle: "التقنيات والأطر والبنية التحتية التي أعتمد عليها في بناء الأنظمة",
    },
    experience: {
      eyebrow: "المسار المهني والأكاديمي",
      heading: "الخبرات والتعليم",
      subtitle: "تصميم وتطوير أنظمة الويب وتطبيقات الجوال وخدمات الـ APIs الإنتاجية",
      educationTitle: "التعليم الأكاديمي",
      degree: "بكالوريوس علوم في تقنية المعلومات (IT)",
      university: "جامعة سبأ",
      eduPeriod: "2020 – 2024",
      certsTitle: "الشهادات والدورات",
      languagesTitle: "اللغات",
      languages: [
        { name: "العربية", level: "اللغة الأم" },
        { name: "الإنجليزية", level: "إجادة عالية" },
        { name: "الصينية", level: "مبتدئ" },
      ],
    },
    projects: {
      eyebrow: "أعمال مختارة",
      edition: "VOL. 01—08",
      headingLead: "من الفكرة إلى ",
      headingAccent: "منتج يعمل.",
      subtitle:
        "مواقع ومنصات وتطبيقات. أفكار تحوّلت لتجارب حقيقية، بكل تفاصيلها.",
      headerCta: "اكتشف الأعمال على GitHub",
      chooseLabel: "اختر تجربة",
      stageTopLabel: "من قلب المشروع",
      stageHint: "تفاصيل تستحق نظرة أقرب",
      stageBadgeTitle: "تجربة متكاملة",
      mobileMockLabel: "WEB & MOBILE",
      actionLink: "التفاصيل تصنع الفرق",
      footerQuote: "فكرة واضحة. تصميم متقن. تجربة تعمل.",
      footerLink: "الأعمال تتكلم",
      totalSuffix: "مشاريع",
      privateBadge: "نظام خاص",
      repoLabel: "عرض الكود",
      liveLabel: "معاينة حية",
      zoomLabel: "تكبير الصورة",
      highlightsLabel: "أبرز المزايا الهندسية",
      categories: {
        All: "الكل",
        "Full-Stack": "متكامل Full-Stack",
        "Back-End": "خلفية Back-End",
        Mobile: "جوال Mobile",
      },
    },
    contact: {
      heading: "تواصل معي",
      subtitle: "هل لديك مشروع ويب أو تطبيق جوال أو نظام API؟ تواصل معي مباشرة عبر البريد أو واتساب أو النموذج التالي.",
      nameLabel: "الاسم",
      namePlaceholder: "اكتب اسمك الكامل",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "you@example.com",
      messageLabel: "الرسالة",
      messagePlaceholder: "أخبرني عن فكرة مشروعك أو المتطلبات...",
      submit: "إرسال عبر البريد",
      sentTitle: "تم تجهيز رسالتك!",
      sentBody:
        "تم فتح تطبيق البريد مع تفاصيل رسالتك إلى riadalsbahy72@gmail.com، كما يمكنك مراسلتي فورًا عبر واتساب.",
      directLinks: "تواصل مباشر",
      whatsappAction: "مراسلة عبر واتساب",
    },
    footer: {
      credit: "تم التصميم والتطوير لرياض علي محمد الصباحي",
      scrollTop: "العودة للأعلى",
    },
  },
} as const;

export const SKILL_ROWS: SkillItem[][] = [
  [
    { id: "csharp", name: "C#", nameAr: "C#", accent: "#9B4F96" },
    { id: "dotnet", name: "ASP.NET Core", nameAr: "ASP.NET Core", accent: "#512BD4" },
    { id: "api", name: "RESTful APIs", nameAr: "RESTful APIs", accent: "#0EA5E9" },
    { id: "sqlserver", name: "SQL Server", nameAr: "SQL Server", accent: "#CC2927" },
    { id: "swagger", name: "Swagger / OpenAPI", nameAr: "Swagger / OpenAPI", accent: "#85EA2D" },
    { id: "auth", name: "Auth & Security", nameAr: "المصادقة والصلاحيات", accent: "#F59E0B" },
    { id: "saas", name: "Multi-Tenant SaaS", nameAr: "معمارية SaaS", accent: "#10B981" },
    { id: "validation", name: "Data Validation", nameAr: "التحقق من البيانات", accent: "#38BDF8" },
  ],
  [
    { id: "nextjs", name: "Next.js", nameAr: "Next.js", accent: "#E2E8F0" },
    { id: "typescript", name: "TypeScript", nameAr: "TypeScript", accent: "#3178C6" },
    { id: "react", name: "React", nameAr: "React", accent: "#61DAFB" },
    { id: "flutter", name: "Flutter", nameAr: "Flutter", accent: "#02569B" },
    { id: "dart", name: "Dart", nameAr: "Dart", accent: "#0175C2" },
    { id: "tailwind", name: "Tailwind CSS", nameAr: "Tailwind CSS", accent: "#06B6D4" },
    { id: "firebase", name: "Firebase", nameAr: "Firebase", accent: "#FFCA28" },
    { id: "mobile", name: "Cross-Platform", nameAr: "تطبيقات متعددة المنصات", accent: "#22C55E" },
  ],
  [
    { id: "git", name: "Git", nameAr: "Git", accent: "#F05032" },
    { id: "github", name: "GitHub", nameAr: "GitHub", accent: "#CBD5E1" },
    { id: "iis", name: "IIS Deployment", nameAr: "نشر IIS", accent: "#0284C7" },
    { id: "winserver", name: "Windows Server 2016", nameAr: "Windows Server 2016", accent: "#0078D6" },
    { id: "vmware", name: "VMware", nameAr: "VMware", accent: "#607078" },
    { id: "storage", name: "Cloud Storage", nameAr: "التخزين السحابي", accent: "#F97316" },
    { id: "realtime", name: "Realtime Database", nameAr: "قواعد بيانات فورية", accent: "#EAB308" },
    { id: "workflows", name: "Enterprise Workflows", nameAr: "سير العمل المؤسسي", accent: "#14B8A6" },
  ],
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "honey-world",
    role: "Full-Stack Developer",
    roleAr: "مطور برمجيات متكامل (Full-Stack)",
    company: "Honey World",
    companyAr: "عالم العسل (Honey World)",
    period: "2025 – 2026",
    bullets: [
      "Architected and developed the Honey World e-commerce web platform to manage and showcase products and services.",
      "Built and launched the cross-platform Honey World mobile application using Flutter and Dart.",
      "Designed and integrated RESTful APIs and back-end services to synchronize data seamlessly between web and mobile.",
      "Engineered core system modules ensuring high reliability, security, and end-to-end infrastructure integration.",
    ],
    bulletsAr: [
      "هندسة وتطوير منصة التجارة الإلكترونية لعرض وإدارة المنتجات والخدمات على الويب.",
      "بناء وإطلاق تطبيق الجوال متعدد المنصات باستخدام Flutter وDart.",
      "تصميم وربط واجهات برمجية RESTful APIs وخدمات خلفية لمزامنة البيانات بسلاسة بين الويب والتطبيق.",
      "تطوير وحدات النظام الأساسية لضمان الموثوقية العالية والأمان والتكامل الشامل للبنية التحتية.",
    ],
    tags: ["Next.js", "Flutter", "ASP.NET Core", "RESTful APIs"],
  },
  {
    id: "bayan-tech",
    role: "Back-End Developer (ASP.NET API)",
    roleAr: "مطور واجهات خلفية (ASP.NET API)",
    company: "Bayan Tech",
    companyAr: "بيان تك (Bayan Tech)",
    period: "2024 – 2025",
    bullets: [
      "Developed and maintained scalable ASP.NET Core REST APIs integrated with relational databases.",
      "Implemented robust input validation, error handling, and query/API optimization to reduce latency.",
      "Documented API endpoints thoroughly using Swagger / OpenAPI for front-end and mobile teams.",
      "Conducted comprehensive API testing and debugging to ensure production stability.",
    ],
    bulletsAr: [
      "تطوير وصيانة واجهات ASP.NET Core REST APIs قابلة للتوسع ومتكاملة مع قواعد البيانات العلائقية.",
      "تنفيذ التحقق الصارم من المدخلات ومعالجة الأخطاء وتحسين استعلامات القاعدة لتقليل زمن الاستجابة.",
      "توثيق نقاط النهاية البرمجية باستخدام Swagger / OpenAPI لتسريع التكامل مع فرق الويب والجوال.",
      "إجراء اختبارات شاملة للواجهات البرمجية وتتبع الأخطاء لضمان استقرار بيئة الإنتاج.",
    ],
    tags: ["C#", "ASP.NET Core", "SQL Server", "Swagger / OpenAPI"],
  },
  {
    id: "aamal-tech",
    role: "Technical Support Specialist",
    roleAr: "أخصائي دعم فني للأنظمة",
    company: "Aamal Tech",
    companyAr: "أعمال تك (Aamal Tech)",
    period: "2023 – 2024",
    bullets: [
      "Diagnosed and resolved technical and system issues for end users both remotely and on-site.",
      "Performed software bug testing, root-cause documentation, and issue escalation.",
      "Managed user roles, access permissions, and system configurations.",
    ],
    bulletsAr: [
      "تشخيص ومعالجة المشكلات التقنية ومشكلات الأنظمة للمستخدمين عن بُعد وميدانيًا.",
      "اختبار الأخطاء البرمجية وتوثيق الأسباب الجذرية وتصعيد المشكلات للفرق الهندسية.",
      "إدارة أدوار المستخدمين وصلاحيات الوصول وإعدادات الأنظمة.",
    ],
    tags: ["System Config", "Access Control", "QA Testing"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "mosheer-site",
    shortName: "Mosheer Agency",
    shortNameAr: "موقع شركة مُشير",
    brandTitle: "MOSHEER DIGITAL",
    title: "Mosheer Software & Digital Marketing — Official Website",
    titleAr: "شركة مُشير للبرمجيات والتسويق الرقمي — الموقع الرسمي",
    category: "Full-Stack",
    categoryEyebrow: "Corporate Agency & Digital Solutions",
    categoryEyebrowAr: "موقع مؤسسي للحلول البرمجية والتحول الرقمي",
    categoryLabelAr: "متكامل Full-Stack",
    domainPill: "mosheer-site.vercel.app",
    capabilities: "ERP/CRM · Digital Identity · Bilingual Next.js",
    capabilitiesAr: "حلول برمجية · هويات رقمية · أتمتة العمليات",
    subtitle: "Next.js • TypeScript • Tailwind CSS • Vercel",
    subtitleAr: "Next.js • TypeScript • Tailwind CSS • Vercel",
    description:
      "Bilingual corporate platform for Mosheer Software & Digital Marketing Company, presenting custom ERP/CRM systems, web & mobile services, case studies, and interactive digital transformation workflows.",
    descriptionAr:
      "المنصة الرسمية لشركة مُشير للبرمجيات والتسويق الرقمي لعرض الأنظمة المخصصة (ERP & CRM)، تطوير المواقع والتطبيقات، ودراسات الحالة.",
    highlights: [
      "Bilingual Arabic RTL / English architecture with floating glassmorphic navigation and animated stat counters.",
      "Dedicated service routes (/services/*) and case study showcase (/works/*) optimized with Next.js.",
      "Responsive dark luxury design deployed live on Vercel with fast page transitions.",
    ],
    highlightsAr: [
      "تصميم ثنائي اللغة مع شريط تنقل زجاجي عائم وعدادات إحصائية تفاعلية عند التمرير.",
      "صفحات متخصصة للخدمات ودراسات الحالة والأعمال المختارة مبنية بـ Next.js.",
      "واجهة داكنة أنيقة سريعة الأداء ومنشورة مباشرة على منصة Vercel.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    visualType: "ess",
    images: [
      "/projects/mosheer-site-1.png",
      "/projects/mosheer-site-2.png",
      "/projects/mosheer-site-3.png",
    ],
    liveUrl: "https://mosheer-site.vercel.app/",
    isPrivate: true,
  },
  {
    id: "thiqa-platform",
    shortName: "Theqah ERP",
    shortNameAr: "منصة وتطبيق ثقة",
    brandTitle: "THEQAH ERP & APP",
    title: "Theqah (ثقة) — Multi-Portal ERP, Storefront & Auctions App",
    titleAr: "منصة وتطبيق ثقة — منظومة ERP والمزادات والمتجر الذكي",
    category: "Full-Stack",
    categoryEyebrow: "Multi-Portal ERP, Auctions & Smart Commerce",
    categoryEyebrowAr: "منظومة إدارة ومختبرات ومزادات ومتجر ذكي",
    categoryLabelAr: "متكامل Full-Stack",
    domainPill: "theqah-erp.app",
    capabilities: "Wholesale Auctions · Lab QR · Smart Advisor",
    capabilitiesAr: "مزادات الجملة · بوابة النحالين · المستشار الذكي",
    subtitle: "Flutter • ASP.NET Core • SQL Server • QR Verification",
    subtitleAr: "Flutter • ASP.NET Core • SQL Server • توثيق QR المخبري",
    description:
      "Integrated ERP and multi-portal commerce platform uniting management/lab operations, B2C storefront, wholesale honey auctions, beekeeper supplier wallets, loyalty club, and a smart recommendation advisor.",
    descriptionAr:
      "منظومة متكاملة تجمع بين بوابة الإدارة والفروع والمختبرات، متجر التجزئة الموثق بوسم QR، مزادات الجملة الحية، بوابة النحالين، والمستشار الذكي.",
    highlights: [
      "Unified multi-portal architecture: Management/Lab ERP, Customer Store, Wholesale Auctions, and Beekeeper Portal.",
      "Lab certificate & QR batch verification (GSO 147, HMF, pollen DNA fingerprint) plus Smart Honey Advisor.",
      "Beekeeper supplier portal with wallet balances, retention guarantees, and loyalty tier rewards.",
    ],
    highlightsAr: [
      "بنية متعددة البوابات: بوابة الإدارة والمختبرات، بوابة العميل والولاء، مزادات الجملة، وبوابة النحالين الموردين.",
      "توثيق الفحوصات المخبرية ووسم QR الفردي لكل عبوة مع المستشار الذكي المرتبط بالمخزون الحي.",
      "محافظ مالية للموردين والمحجوزات الضمانية مع نظام مزايدات فوري ونادي ولاء متدرج.",
    ],
    stack: ["Flutter", "ASP.NET Core", "SQL Server", "QR Auth", "ERP"],
    visualType: "honey",
    images: [
      "/projects/thiqa-1.jpeg",
      "/projects/thiqa-2.jpeg",
      "/projects/thiqa-3.jpeg",
      "/projects/thiqa-4.jpeg",
    ],
    isPrivate: true,
  },
  {
    id: "ess-system",
    shortName: "Mosheer ESS",
    shortNameAr: "نظام مشير ESS",
    brandTitle: "MOSHEER ESS",
    title: "Mosheer — Employee Self-Service & Attendance (ESS)",
    titleAr: "مشير — نظام الخدمة الذاتية والحضور والانصراف (ESS)",
    category: "Full-Stack",
    categoryEyebrow: "Enterprise HR & Workforce Platform",
    categoryEyebrowAr: "منظومة موارد بشرية مؤسسية",
    categoryLabelAr: "متكامل Full-Stack",
    domainPill: "mosheer-ess.app",
    capabilities: "Attendance · Payroll · Mobile Requests",
    capabilitiesAr: "تتبع الحضور · مسير الرواتب · الاعتمادات",
    subtitle: "ASP.NET Core • SQL Server • Next.js • TypeScript • Flutter",
    subtitleAr: "ASP.NET Core • SQL Server • Next.js • TypeScript • Flutter",
    description:
      "End-to-end enterprise HR platform managing employee attendance, shift scheduling, payroll summaries, approvals, and automated reporting across web and mobile.",
    descriptionAr:
      "منظومة موارد بشرية متكاملة لإدارة الحضور والمناوبات ومسير الرواتب والاعتمادات عبر لوحة ويب وتطبيق جوال.",
    highlights: [
      "Bilingual Next.js & TypeScript dashboard with real-time workforce KPIs and payroll insights.",
      "Flutter cross-platform mobile app enabling shift management and self-service requests.",
      "ASP.NET Core & SQL Server back-end automating late-arrival calculations and reports.",
    ],
    highlightsAr: [
      "لوحة تحكم ثنائية اللغة بـ Next.js وTypeScript لمراقبة الحضور والرواتب والاعتمادات لحظيًا.",
      "تطبيق Flutter متعدد المنصات لإدارة المناوبات وتقديم طلبات الإجازات والخدمة الذاتية.",
      "خلفية ASP.NET Core وSQL Server لأتمتة احتساب التأخير وإصدار التقارير اليومية.",
    ],
    stack: ["ASP.NET Core", "SQL Server", "Next.js", "TypeScript", "Flutter"],
    visualType: "ess",
    images: [
      "/projects/ess-1.png",
      "/projects/ess-2.png",
      "/projects/ess-3.png",
    ],
    isPrivate: true,
  },
  {
    id: "honey-world-web",
    shortName: "Honey World",
    shortNameAr: "عالم العسل",
    brandTitle: "HONEY WORLD",
    title: "Yemeni Honey World — Corporate & E-Commerce Platform",
    titleAr: "شركة عالم العسل اليمني — الموقع والمتجر الإلكتروني",
    category: "Full-Stack",
    categoryEyebrow: "B2B & B2C E-Commerce Ecosystem",
    categoryEyebrowAr: "منصة تجارة إلكترونية ومؤسسية",
    categoryLabelAr: "متكامل Full-Stack",
    domainPill: "yemenihoneyworld.com",
    capabilities: "75+ Products · B2B/B2C Cart · API Sync",
    capabilitiesAr: "كتالوج المنتجات · سلة الطلبات · مزامنة المخزون",
    subtitle: "Next.js • TypeScript • ASP.NET Core • RESTful APIs",
    subtitleAr: "Next.js • TypeScript • ASP.NET Core • RESTful APIs",
    description:
      "Official corporate and e-commerce web platform showcasing 75+ verified honey, dates, and natural care products across B2B & B2C channels with integrated cart and order workflows.",
    descriptionAr:
      "الموقع الرسمي والمتجر الإلكتروني لعالم العسل اليمني مع تصفح الأقسام والبيع بالتجزئة والجملة وربط المخزون.",
    highlights: [
      "Custom brand UI showcasing categories, branch networks, and lab-verified products.",
      "Synchronized RESTful APIs connecting web storefront orders with internal inventory.",
      "Interactive cart drawer, product filtering, and streamlined checkout flow.",
    ],
    highlightsAr: [
      "واجهة فاخرة تستعرض الأقسام التخصصية وشبكة الفروع والمنتجات المفحوصة مخبريًا.",
      "واجهات RESTful APIs متزامنة لربط طلبات المتجر الإلكتروني بالمخزون الداخلي.",
      "سلة مشتريات تفاعلية وتصفية ذكية للمنتجات وتجربة إتمام طلب سلسة.",
    ],
    stack: ["Next.js", "TypeScript", "ASP.NET Core", "RESTful APIs"],
    visualType: "honey",
    images: [
      "/projects/honey-web-1.png",
      "/projects/honey-web-2.png",
      "/projects/honey-web-3.png",
    ],
    isPrivate: true,
  },
  {
    id: "sara-gifts",
    shortName: "Sara For Gift",
    shortNameAr: "سارة للهدايا",
    brandTitle: "SARA FOR GIFT",
    title: "Sara For Gift — Luxury Floral & Gift Store",
    titleAr: "سارة للهدايا — متجر الورود والهدايا الفاخرة",
    category: "Full-Stack",
    categoryEyebrow: "Luxury Boutique E-Commerce",
    categoryEyebrowAr: "متجر تنسيق الورود والهدايا",
    categoryLabelAr: "متكامل Full-Stack",
    domainPill: "saraforgift.sa",
    capabilities: "Custom Orders · Bilingual · Gift Bag",
    capabilitiesAr: "التفصيل الخاص · حقيبة الهدايا · طلب فوري",
    subtitle: "Next.js • TypeScript • Tailwind CSS • Custom Order Builder",
    subtitleAr: "Next.js • TypeScript • Tailwind CSS • طلب تصميم خاص",
    description:
      "Bilingual luxury e-commerce boutique for curated floral arrangements, wedding stands, and bespoke gift packaging in Riyadh with custom order requests and WhatsApp integration.",
    descriptionAr:
      "متجر إلكتروني فاخر ثنائي اللغة لتنسيق الورود واستاندات الاستقبال والهدايا الخاصة في الرياض.",
    highlights: [
      "Bilingual AR/EN storefront with refined editorial layout and custom gift bag drawer.",
      "Dedicated bespoke customization workflow alongside category & occasion browsing.",
      "Instant WhatsApp order routing and responsive mobile-first shopping experience.",
    ],
    highlightsAr: [
      "واجهة ثنائية اللغة (عربي/إنجليزي) بتصميم تحريري أنيق وحقيبة هدايا تفاعلية.",
      "مسار مخصص لطلبات التفصيل الخاص بجانب تصفح الأقسام والمناسبات.",
      "ربط فوري لطلبات العملاء عبر واتساب وتجربة تسوق متجاوبة على جميع الشاشات.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "E-Commerce"],
    visualType: "honey",
    images: [
      "/projects/sara-gifts-1.png",
      "/projects/sara-gifts-2.png",
      "/projects/sara-gifts-3.png",
    ],
    isPrivate: true,
  },
  {
    id: "honey-world-app",
    shortName: "Honey App",
    shortNameAr: "تطبيق عالم العسل",
    brandTitle: "HONEY WORLD APP",
    title: "Honey World — Mobile Management & Store App",
    titleAr: "عالم العسل — تطبيق الإدارة والمتجر للجوال",
    category: "Mobile",
    categoryEyebrow: "Cross-Platform Flutter Commerce",
    categoryEyebrowAr: "تطبيق جوال للإدارة والتجارة",
    categoryLabelAr: "تطبيق جوال",
    domainPill: "flutter.app/honey-world",
    capabilities: "Order Tracking · Inventory · Sales Reports",
    capabilitiesAr: "تتبع الطلبات · المخزون الملكي · تقارير المبيعات",
    subtitle: "Flutter • Dart • Firebase",
    subtitleAr: "Flutter • Dart • Firebase",
    description:
      "Cross-platform Flutter mobile application for internal store operations, real-time order tracking, inventory/pricing control, user role management, and sales reporting.",
    descriptionAr:
      "تطبيق جوال بـ Flutter لإدارة متجر العسل، تتبع الطلبات لحظيًا، إدارة المخزون، وإصدار تقارير المبيعات.",
    highlights: [
      "Executive dashboard tracking daily, weekly, and monthly order analytics.",
      "Firebase Authentication, Cloud Storage, and Realtime Database synchronization.",
      "Role-based user permissions, product catalog management, and top-selling reports.",
    ],
    highlightsAr: [
      "لوحة تحكم شاملة تتابع حركة الطلبات اليومية والأسبوعية والشهرية.",
      "مزامنة فورية عبر Firebase Realtime Database وتخزين سحابي ومصادقة آمنة.",
      "إدارة صلاحيات المستخدمين والمخزون الملكي وتقارير المنتجات الأكثر مبيعًا.",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Realtime DB"],
    visualType: "honey",
    images: [
      "/projects/honey-app-cover.jpg",
      "/projects/honey-app-1.jpg",
      "/projects/honey-app-2.jpg",
    ],
    isPrivate: true,
  },
  {
    id: "wadi-alain-qms",
    shortName: "Wadi Al-Ain",
    shortNameAr: "وادي العين",
    brandTitle: "WADI AL-AIN QMS",
    title: "Wadi Al-Ain Factory — Quality Management System",
    titleAr: "مصنع وادي العين — نظام وتطبيق إدارة الجودة",
    category: "Full-Stack",
    categoryEyebrow: "Industrial QA & Inspection Suite",
    categoryEyebrowAr: "نظام ضمان جودة خطوط الإنتاج",
    categoryLabelAr: "متكامل Full-Stack",
    domainPill: "wadialain-qms.app",
    capabilities: "Shifts · Lab & Hygiene QA · Auto Reports",
    capabilitiesAr: "إدارة الورديات · فحص الجودة · تقارير آلية",
    subtitle: "Flutter • Full-Stack Web/Mobile • SQL Database • Reporting Engine",
    subtitleAr: "Flutter • ويب وجوال متكامل • قاعدة بيانات SQL • محرك تقارير",
    description:
      "Custom quality assurance and production compliance platform built for Wadi Al-Ain Factory, covering shift management, hygiene inspections, lab checks, and automated quality reporting.",
    descriptionAr:
      "نظام لضمان الجودة ومراقبة خطوط الإنتاج في مصنع وادي العين مع إدارة الورديات وفحوصات المختبر والتقارير.",
    highlights: [
      "Dedicated modules for shift scheduling, hygiene checklists, water/raw-material QA, and final inspection.",
      "Real-time compliance metrics (100% conformance tracking) and 7-day production charts.",
      "Biometric login support, user/role administration, and automated reporting engine.",
    ],
    highlightsAr: [
      "وحدات متخصصة لإدارة الورديات، فحوصات الشؤون الصحية، جودة المياه والمواد الخام، والمنتج النهائي.",
      "مؤشرات مطابقة فورية ورسوم بيانية لأداء الإنتاج خلال آخر 7 أيام.",
      "دعم تسجيل الدخول بالبصمة، إدارة الصلاحيات، ومحرك تقارير آلي شامل.",
    ],
    stack: ["Flutter", "SQL Database", "Full-Stack", "Reporting Engine"],
    visualType: "quality",
    images: [
      "/projects/wadi-alain-cover.png",
      "/projects/wadi-alain-1.jpg",
      "/projects/wadi-alain-2.jpg",
    ],
    isPrivate: true,
  },
  {
    id: "hotel-management",
    shortName: "Hotel System",
    shortNameAr: "إدارة الفنادق",
    brandTitle: "HOTEL MANAGEMENT",
    title: "Hotel Management System",
    titleAr: "نظام إدارة الفنادق",
    category: "Back-End",
    categoryEyebrow: "Scalable RESTful API Engine",
    categoryEyebrowAr: "منظومة خدمات خلفية للفنادق",
    categoryLabelAr: "خلفية Back-End",
    domainPill: "api.hotel-ops.local/swagger",
    capabilities: "Reservations · Check-In/Out · Billing",
    capabilitiesAr: "حجوزات الغرف · إجراءات النزلاء · الفوترة الآلية",
    subtitle: "ASP.NET Core • C# • RESTful APIs • SQL Server",
    subtitleAr: "ASP.NET Core • C# • RESTful APIs • SQL Server",
    description:
      "Scalable back-end architecture and relational database engine powering comprehensive hotel operations, room reservations, check-in/out workflows, and automated billing.",
    descriptionAr:
      "بنية خلفية وقواعد بيانات علائقية لإدارة حجوزات الغرف وإجراءات الدخول والخروج والفوترة الآلية.",
    highlights: [
      "Clean ASP.NET Core RESTful APIs covering reservations, guest lifecycles, and billing.",
      "Normalized Microsoft SQL Server schema designed for high transactional integrity.",
      "Role-based authentication and endpoint protection across all hotel modules.",
    ],
    highlightsAr: [
      "واجهات برمجية نظيفة بـ ASP.NET Core تغطي الحجوزات وسير عمل النزلاء والفوترة.",
      "تصميم مخطط قاعدة بيانات SQL Server علائقي يضمن سلامة المعاملات.",
      "تطبيق آليات مصادقة وصلاحيات آمنة عبر جميع نقاط النهاية.",
    ],
    stack: ["ASP.NET Core", "C#", "RESTful APIs", "SQL Server"],
    visualType: "hotel",
    images: [],
    isPrivate: true,
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Advanced Flutter Framework Course",
    titleAr: "دورة متقدمة في إطار عمل Flutter",
    provider: "Udemy",
  },
  {
    title: "Introduction to Flutter Framework",
    titleAr: "مقدمة في إطار عمل Flutter",
    provider: "Simplilearn",
  },
  {
    title: "Statistics and Hypothesis Testing for Data Science",
    titleAr: "الإحصاء واختبار الفرضيات لعلم البيانات",
    provider: "Udemy",
  },
  {
    title: "Advanced English Language Diploma",
    titleAr: "دبلوم اللغة الإنجليزية المتقدم",
    provider: "New Horizons Institute",
    period: "2018 – 2020",
  },
];
