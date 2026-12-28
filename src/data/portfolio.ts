export type Language = "en" | "ar";
export type Project = {
    title: string;
    titleAr: string;
    category: "Frontend" | "Full Stack";
    description: string;
    descriptionAr: string;
    technologies: string[];
    screenshots: string[];
    demo: string;
    repository: string;
};

/** Verified project details supplied by Youssef. Keep display copy and links here. */
export const projects: Project[] = [
    {
        title: "Job Application Tracker Kanban Dashboard",
        titleAr: "لوحة متابعة طلبات التوظيف",
        category: "Full Stack",
        description: "A responsive Kanban job tracker for managing applications across stages, with notes, tags, and drag-and-drop columns.",
        descriptionAr: "لوحة كانبان متجاوبة لمتابعة طلبات التوظيف عبر مراحلها، مع الملاحظات والوسوم وإمكانية نقل البطاقات بالسحب والإفلات.",
        technologies: ["Next.js 16", "React 19", "Tailwind CSS 4", "Shadcn UI", "MongoDB", "Mongoose", "Better Auth", "@dnd-kit"],
        screenshots: ["/projects-images/job-app/1.png", "/projects-images/job-app/2.png", "/projects-images/job-app/3.webp", "/projects-images/job-app/4.webp"],
        demo: "https://job-application-tracker-nu-two.vercel.app/",
        repository: "https://github.com/YoussefScript/job-application-tracker",
    },
    {
        title: "Event Planner",
        titleAr: "منظم الفعاليات",
        category: "Full Stack",
        description: "A full stack event planning application built with Next.js, Prisma, PostgreSQL, and NextAuth.js.",
        descriptionAr: "تطبيق متكامل لتخطيط الفعاليات، مبني باستخدام Next.js وPrisma وPostgreSQL وNextAuth.js.",
        technologies: ["Next.js 15", "React 19", "Tailwind CSS 4", "PostgreSQL", "Prisma", "Neon", "NextAuth.js v5", "Zod"],
        screenshots: ["/projects-images/event-plan/1.png", "/projects-images/event-plan/2.png", "/projects-images/event-plan/3.png", "/projects-images/event-plan/4.png"],
        demo: "https://event-planner-theta-ochre.vercel.app/",
        repository: "https://github.com/YoussefScript/event-planner",
    },
    {
        title: "E-Commerce Admin Dashboard",
        titleAr: "لوحة إدارة متجر إلكتروني",
        category: "Full Stack",
        description: "A high-performance admin dashboard for managing multiple stores, products, and analytics, with Stripe payments and Clerk authentication.",
        descriptionAr: "لوحة إدارة عالية الأداء للتحكم في متاجر متعددة ومنتجاتها وتحليلاتها، مع مدفوعات Stripe ومصادقة Clerk.",
        technologies: ["Next.js 16", "Tailwind CSS 4", "Prisma", "Zod", "Zustand", "Clerk", "Stripe"],
        screenshots: ["/projects-images/e-commerce-admin/1.png", "/projects-images/e-commerce-admin/2.png", "/projects-images/e-commerce-admin/3.png", "/projects-images/e-commerce-admin/4.png"],
        demo: "https://ecommerce-admin-inky-alpha.vercel.app/",
        repository: "https://github.com/YoussefScript/ecommerce-admin",
    },
    {
        title: "E-Commerce Store",
        titleAr: "متجر إلكتروني",
        category: "Full Stack",
        description: "A luxury storefront with a cinematic interface, smooth interactions, a persistent Zustand cart, and Stripe checkout.",
        descriptionAr: "واجهة متجر فاخرة بتصميم سينمائي وتفاعلات سلسة وسلة مشتريات مستمرة باستخدام Zustand ودفع آمن عبر Stripe.",
        technologies: ["Next.js 16", "Tailwind CSS 4", "Zod", "Prisma", "Zustand", "Clerk", "Stripe"],
        screenshots: ["/projects-images/ecommerce-storefront/1.png", "/projects-images/ecommerce-storefront/2.png", "/projects-images/ecommerce-storefront/3.png", "/projects-images/ecommerce-storefront/4.png", "/projects-images/ecommerce-storefront/5.png"],
        demo: "https://ecommerce-store-psi-rust.vercel.app/",
        repository: "https://github.com/YoussefScript/ecommerce-store",
    },
    {
        title: "SaaS Landing Page",
        titleAr: "صفحة هبوط لخدمة SaaS",
        category: "Frontend",
        description: "A responsive UX and UI website built with React and Vite, with smooth interactions and a polished user experience.",
        descriptionAr: "موقع متجاوب لتجربة المستخدم والواجهة، مبني باستخدام React وVite، مع تفاعلات سلسة وتجربة مصقولة.",
        technologies: ["React", "Vite", "Tailwind CSS"],
        screenshots: ["/projects-images/saas-landing-page/1.png", "/projects-images/saas-landing-page/2.png", "/projects-images/saas-landing-page/3.png", "/projects-images/saas-landing-page/4.png"],
        demo: "https://modern-ux-ui-landing-page.vercel.app/",
        repository: "https://github.com/YoussefScript/modern-ux-ui-landing-page",
    },
    {
        title: "SkyCast Weather Dashboard",
        titleAr: "لوحة الطقس SkyCast",
        category: "Frontend",
        description: "A weather application with interactive maps and real-time geocoding, glassmorphic UI, and detailed solar information.",
        descriptionAr: "تطبيق طقس بخرائط تفاعلية وتحديد مواقع فوري وواجهة زجاجية وتفاصيل شمسية متعددة.",
        technologies: ["React 19", "Vite", "Tailwind CSS 4", "Zod", "TanStack Query"],
        screenshots: ["/projects-images/weather-dashboard/1.png", "/projects-images/weather-dashboard/2.png", "/projects-images/weather-dashboard/3.png", "/projects-images/weather-dashboard/4.png"],
        demo: "https://skycast-beige-delta.vercel.app/",
        repository: "https://github.com/YoussefScript/Weather-React-DashBoard",
    },
];

// Update categories and technologies here; the UI renders icons from each technology name.
export const skillGroups = [
    { name: "Frontend", nameAr: "واجهات أمامية", items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Shadcn UI", "React Router", "TanStack Query", "Zustand"] },
    { name: "Backend", nameAr: "الخلفية", items: ["NestJS", "PostgreSQL", "MongoDB", "Prisma", "Mongoose", "Zod", "Clerk", "Better Auth"] },
    { name: "Tools & Workflow", nameAr: "الأدوات وسير العمل", items: ["Git", "GitHub", "Postman"] },
];

// copyValue is the useful address/number/URL copied by each contact card's copy button.
export const contactLinks = [
    { label: "Email", value: "youssef1362009kamel@gmail.com", copyValue: "youssef1362009kamel@gmail.com", href: "mailto:youssef1362009kamel@gmail.com", icon: "mail" },
    { label: "WhatsApp", value: "+20 155 335 6036", copyValue: "+201553356036", href: "https://wa.me/201553356036", icon: "whatsapp" },
    { label: "LinkedIn", value: "Youssef Beshay", copyValue: "https://www.linkedin.com/in/youssefbeshay/", href: "https://www.linkedin.com/in/youssefbeshay/", icon: "linkedin" },
    { label: "GitHub", value: "YoussefScript", copyValue: "https://github.com/YoussefScript", href: "https://github.com/YoussefScript", icon: "github" },
] as const;

// English and Arabic use the same keys so every visible section can switch languages together.
export type ExperienceEntry = {
    role: string;
    roleAr: string;
    organization: string;
    organizationAr: string;
    startMonth: string;
    endMonth?: string;
    description?: string;
    descriptionAr?: string;
    logo: "freelance" | "webnabt";
};

export const experiences: ExperienceEntry[] = [
    {
        role: "Front End Web Developer",
        roleAr: "مطور واجهات ويب أمامية",
        organization: "WebNabt · Remote",
        organizationAr: "WebNabt · عن بُعد",
        startMonth: "2026-12",
        logo: "webnabt",
    },
    {
        role: "Full Stack Web Developer",
        roleAr: "مطور ويب Full Stack",
        organization: "Freelance · Self-employed",
        organizationAr: "عمل حر · مستقل",
        startMonth: "2025-01",
        endMonth: "2026-12",
        logo: "freelance",
    },
];
export const content = {
    en: {
        nav: ["Home", "About", "Skills", "Projects", "Contact"],
        welcome: "Welcome to my portfolio",
        hello: "Hi, I’m", name: "Youssef Beshay.", role: "Full Stack Web Developer",
        intro: "I build thoughtful, responsive web experiences with a focus on clean interfaces, maintainable code, and the details that make products feel right.",
        work: "Explore my work", talk: "Let’s talk", scroll: "SCROLL TO EXPLORE", about: "Experience",
        aboutText: "I am Youssef Beshay, a 17-year-old full stack developer in my second year of high school with over two years of experience in building modern web applications with Next.js, bringing together responsive interfaces and the functionality behind them. I am also working to deepen my backend skills with Node.js, NestJS, and other server-side technologies, so I can build more complete applications and grow into a stronger full stack developer.",
        statsLabel: "At a glance",
        yearsExperienceLabel: "Years of Experience",
        projectsCompletedLabel: "Projects Completed",
        skills: "Tools I work with", projects: "Selected projects", projectHint: "A selection of frontend and full stack work.", projectFiltersLabel: "Filter projects by category", allProjects: "All",
        demo: "Live demo", repository: "Source code",
        previewLabel: "Project preview", previewImage: "Screenshot", openPreview: "Open full screen", closePreview: "Close preview", previousImage: "Previous screenshot", nextImage: "Next screenshot", chooseImage: "Choose screenshot",
        contact: "Have an idea?", contactText: "Choose a channel and tell me what you’re building.",
        copyAction: "Copy contact detail", copied: "Copied", copyFailed: "Copy failed",
        footer: "© 2026 Youssef Beshay", top: "Back to top",
        category: { Frontend: "Frontend", "Full Stack": "Full stack" },
    },
    ar: {
        nav: ["الرئيسية", "نبذة", "المهارات", "المشاريع", "تواصل"],
        welcome: "مرحباً بك في معرض أعمالي",
        hello: "مرحباً، أنا", name: "يوسف بشاي.", role: "مطور Full Stack",
        intro: "أبني تجارب ويب متجاوبة ومدروسة، مع التركيز على الواجهات الواضحة والكود المنظم والتفاصيل التي تجعل المنتج مميزاً.",
        work: "استكشف أعمالي", talk: "لنتحدث", scroll: "تصفح الموقع", about: "الخبرة",
        aboutText: "أنا يوسف بشاي، مطور Full Stack أبلغ من العمر ١٧ عاماً وأدرس في الصف الثاني الثانوي، ولدي خبرة تزيد على عامين في بناء تطبيقات ويب حديثة باستخدام Next.js، تجمع بين الواجهات المتجاوبة والوظائف التي يحتاجها التطبيق. كما أعمل على تعميق مهاراتي في الباك إند باستخدام Node.js وNestJS وغيرها من تقنيات الخوادم، حتى أتمكن من بناء تطبيقات أكثر تكاملاً والتطور كمطور Full Stack أقوى.",
        statsLabel: "نبذة بالأرقام",
        yearsExperienceLabel: "سنوات الخبرة",
        projectsCompletedLabel: "المشاريع المكتملة",
        skills: "التقنيات التي أستخدمها", projects: "مشاريع مختارة", projectHint: "مجموعة من مشاريع الواجهات والتطوير المتكامل.", projectFiltersLabel: "تصفية المشاريع حسب النوع", allProjects: "الكل",
        demo: "الموقع المباشر", repository: "الكود المصدري",
        previewLabel: "معاينة المشروع", previewImage: "لقطة شاشة", openPreview: "فتح بملء الشاشة", closePreview: "إغلاق المعاينة", previousImage: "الصورة السابقة", nextImage: "الصورة التالية", chooseImage: "اختيار لقطة الشاشة",
        contact: "هل لديك فكرة؟", contactText: "اختر وسيلة التواصل وأخبرني عما تعمل عليه.",
        copyAction: "نسخ بيانات التواصل", copied: "تم النسخ", copyFailed: "تعذر النسخ",
        footer: "© ٢٠٢٦ يوسف بشاي", top: "العودة للأعلى",
        category: { Frontend: "واجهات أمامية", "Full Stack": "تطوير متكامل" },
    },
} as const;

export type Copy = (typeof content)[Language];
