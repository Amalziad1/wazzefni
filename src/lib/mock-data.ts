import type { Job } from "@/src/types/job";

export const featuredJobs: Job[] = [
  {
    id: "product-designer-riyadh",
    title: "مصمم منتجات رقمية",
    company: "شركة نماء التقنية",
    location: "رام الله، فلسطين",
    city: "رام الله",
    type: "دوام كامل",
    workMode: "من المقر",
    salary: "1,800 - 2,500 $",
    salaryMin: 1800,
    salaryMax: 2500,
    experience: "3 سنوات",
    experienceLevel: "متوسط",
    postedAt: "منذ يومين",
    category: "التصميم والإبداع",
    summary: "قيادة تجربة المستخدم وتصميم واجهات عربية متقنة لمنتج توظيف سريع النمو.",
    description:
      "نبحث عن مصمم منتجات شغوف بالتفاصيل لقيادة تجربة المستخدم في منصة وظفني. ستعمل ضمن فريق متعدد التخصصات لتصميم رحلات استخدام سلسة تربط الباحثين عن العمل بأصحاب العمل، مع تركيز خاص على جودة الواجهة العربية RTL وسهولة الاستخدام على الجوال. هذا الدور مثالي لمن يستمتع بحل مشكلات حقيقية تؤثر على آلاف المستخدمين في فلسطين.",
    responsibilities: [
      "تصميم تدفقات الاستخدام من الاكتشاف حتى التقديم",
      "التعاون مع فرق المنتج والهندسة لصناعة مكونات قابلة لإعادة الاستخدام",
      "تحسين تجربة الجوال والواجهة العربية RTL",
      "إجراء اختبارات قابلية الاستخدام وتحليل سلوك المستخدمين",
    ],
    requirements: [
      "خبرة لا تقل عن 3 سنوات في تصميم المنتجات الرقمية",
      "إتقان أدوات التصميم مثل Figma وبناء أنظمة تصميم",
      "فهم عميق لمبادئ تجربة المستخدم والوصولية",
      "القدرة على العمل ضمن فريق سريع الإيقاع وإدارة أولويات متعددة",
    ],
    benefits: [
      "راتب تنافسي مع مراجعات دورية",
      "نظام عمل مرن وإجازات مدفوعة",
      "تأمين صحي شامل",
      "ميزانية سنوية للتطوير المهني",
    ],
    skills: ["Figma", "Design Systems", "User Research", "Prototyping", "RTL"],
    tags: ["Figma", "Design Systems", "RTL"],
  },
  {
    id: "frontend-engineer-remote",
    title: "مهندس واجهات أمامية",
    company: "Bright Stack",
    location: "نابلس، فلسطين",
    city: "نابلس",
    type: "دوام كامل",
    workMode: "هجين",
    salary: "2,800 - 3,600 $",
    salaryMin: 2800,
    salaryMax: 3600,
    experience: "2-4 سنوات",
    experienceLevel: "متوسط",
    postedAt: "منذ 5 ساعات",
    category: "الهندسة",
    summary: "تطوير صفحات عالية الأداء باستخدام Next.js وTypeScript مع تركيز على تجربة الباحث عن عمل.",
    responsibilities: [
      "بناء واجهات قابلة للتوسع باستخدام App Router",
      "تكامل مع Supabase للبيانات والمصادقة",
      "تحسين الوصولية والأداء على مختلف الأجهزة",
    ],
    tags: ["Next.js", "TypeScript", "Supabase"],
  },
  {
    id: "talent-specialist-dubai",
    title: "أخصائي استقطاب مواهب",
    company: "Future Hiring",
    location: "غزة، فلسطين",
    city: "غزة",
    type: "دوام كامل",
    workMode: "من المقر",
    salary: "1,400 - 1,900 $",
    salaryMin: 1400,
    salaryMax: 1900,
    experience: "4 سنوات",
    experienceLevel: "خبير",
    postedAt: "منذ يوم",
    category: "الموارد البشرية",
    summary: "إدارة دورة التوظيف الكاملة وبناء علاقات قوية مع أصحاب العمل والمرشحين.",
    responsibilities: [
      "صياغة إعلانات وظائف واضحة ومقنعة",
      "فرز المرشحين وإدارة المقابلات",
      "تحليل أداء القنوات وتحسين معدلات التوظيف",
    ],
    tags: ["Recruitment", "ATS", "Employer Branding"],
  },
  {
    id: "backend-engineer-remote",
    title: "مهندس أنظمة خلفية",
    company: "مدار الرقمية",
    location: "بيت لحم، فلسطين",
    city: "بيت لحم",
    type: "دوام كامل",
    workMode: "عن بعد",
    salary: "3,000 - 4,200 $",
    salaryMin: 3000,
    salaryMax: 4200,
    experience: "5 سنوات",
    experienceLevel: "خبير",
    postedAt: "منذ 3 أيام",
    category: "الهندسة",
    summary: "تصميم وبناء خدمات خلفية موثوقة وقابلة للتوسع باستخدام Node.js وPostgreSQL.",
    responsibilities: [
      "تصميم واجهات برمجية REST وGraphQL",
      "تحسين أداء قواعد البيانات",
      "ضمان أمان وموثوقية الأنظمة",
    ],
    tags: ["Node.js", "PostgreSQL", "Docker"],
  },
  {
    id: "marketing-specialist-hebron",
    title: "أخصائي تسويق رقمي",
    company: "مدار الرقمية",
    location: "الخليل، فلسطين",
    city: "الخليل",
    type: "دوام جزئي",
    workMode: "هجين",
    salary: "900 - 1,300 $",
    salaryMin: 900,
    salaryMax: 1300,
    experience: "سنتان",
    experienceLevel: "مبتدئ",
    postedAt: "منذ أسبوع",
    category: "المبيعات والتسويق",
    summary: "إدارة حملات التسويق الرقمي عبر منصات التواصل وتحليل الأداء لتحقيق النمو.",
    responsibilities: [
      "إدارة حملات إعلانية مدفوعة",
      "إنشاء محتوى جذاب باللغة العربية",
      "تحليل مؤشرات الأداء وتقديم التقارير",
    ],
    tags: ["SEO", "Social Media", "Analytics"],
  },
  {
    id: "accountant-ramallah",
    title: "محاسب مالي",
    company: "بيت الخبرة",
    location: "رام الله، فلسطين",
    city: "رام الله",
    type: "دوام كامل",
    workMode: "من المقر",
    salary: "1,200 - 1,700 $",
    salaryMin: 1200,
    salaryMax: 1700,
    experience: "3 سنوات",
    experienceLevel: "متوسط",
    postedAt: "منذ 4 أيام",
    category: "المحاسبة والمالية",
    summary: "إعداد التقارير المالية وإدارة الحسابات وضمان الامتثال للمعايير المحاسبية.",
    responsibilities: [
      "إعداد الميزانيات والقوائم المالية",
      "متابعة الفواتير والمدفوعات",
      "التنسيق مع المدققين الخارجيين",
    ],
    tags: ["Excel", "QuickBooks", "التدقيق"],
  },
  {
    id: "teacher-jenin",
    title: "معلم لغة إنجليزية",
    company: "أوج للتعليم",
    location: "جنين، فلسطين",
    city: "جنين",
    type: "دوام كامل",
    workMode: "من المقر",
    salary: "800 - 1,100 $",
    salaryMin: 800,
    salaryMax: 1100,
    experience: "سنة واحدة",
    experienceLevel: "مبتدئ",
    postedAt: "منذ 6 أيام",
    category: "التعليم والتدريب",
    summary: "تدريس اللغة الإنجليزية لمراحل مختلفة وتطوير مهارات الطلاب اللغوية.",
    responsibilities: [
      "إعداد الخطط الدراسية",
      "تقييم أداء الطلاب",
      "استخدام أساليب تعليمية تفاعلية",
    ],
    tags: ["تدريس", "مناهج", "TOEFL"],
  },
];

export const filterCities = [
  "رام الله",
  "نابلس",
  "غزة",
  "الخليل",
  "بيت لحم",
  "جنين",
];

export const filterJobTypes = ["دوام كامل", "دوام جزئي", "تدريب", "عقد مؤقت"];

export const filterWorkModes: Job["workMode"][] = ["عن بعد", "من المقر", "هجين"];

export const filterExperienceLevels: Job["experienceLevel"][] = [
  "مبتدئ",
  "متوسط",
  "خبير",
];

export const jobCategories = [
  { name: "تقنية المعلومات", icon: "Code2", jobs: 320 },
  { name: "التصميم والإبداع", icon: "PenTool", jobs: 145 },
  { name: "المبيعات والتسويق", icon: "Megaphone", jobs: 210 },
  { name: "المحاسبة والمالية", icon: "Calculator", jobs: 128 },
  { name: "الهندسة", icon: "HardHat", jobs: 174 },
  { name: "التعليم والتدريب", icon: "GraduationCap", jobs: 96 },
  { name: "الصحة والرعاية", icon: "Stethoscope", jobs: 87 },
  { name: "الموارد البشرية", icon: "Users", jobs: 63 },
];

export const featuredCompanies = [
  { name: "شركة نماء التقنية", industry: "تطوير برمجيات", location: "رام الله", openJobs: 12 },
  { name: "Bright Stack", industry: "حلول سحابية", location: "نابلس", openJobs: 8 },
  { name: "Future Hiring", industry: "استقطاب مواهب", location: "غزة", openJobs: 5 },
  { name: "بيت الخبرة", industry: "استشارات مالية", location: "الخليل", openJobs: 7 },
  { name: "مدار الرقمية", industry: "تسويق رقمي", location: "بيت لحم", openJobs: 9 },
  { name: "أوج للتعليم", industry: "تعليم وتدريب", location: "جنين", openJobs: 4 },
];

export type CompanyProfile = {
  industry: string;
  location: string;
  size: string;
  about: string;
};

export const companyProfiles: Record<string, CompanyProfile> = {
  "شركة نماء التقنية": {
    industry: "تطوير برمجيات",
    location: "رام الله، فلسطين",
    size: "50 - 100 موظف",
    about:
      "شركة نماء التقنية شركة رائدة في تطوير الحلول الرقمية في فلسطين، تعمل على بناء منتجات تقنية تخدم السوق المحلي والإقليمي.",
  },
  "Bright Stack": {
    industry: "حلول سحابية",
    location: "نابلس، فلسطين",
    size: "20 - 50 موظف",
    about:
      "Bright Stack تقدم حلولاً سحابية متقدمة للشركات الناشئة والمؤسسات، مع فريق هندسي متخصص في التقنيات الحديثة.",
  },
  "Future Hiring": {
    industry: "استقطاب مواهب",
    location: "غزة، فلسطين",
    size: "10 - 20 موظف",
    about:
      "Future Hiring متخصصة في خدمات التوظيف واستقطاب المواهب، وتساعد الشركات على بناء فرق عمل قوية.",
  },
  "مدار الرقمية": {
    industry: "تسويق رقمي",
    location: "بيت لحم، فلسطين",
    size: "20 - 50 موظف",
    about:
      "مدار الرقمية وكالة تسويق رقمي تساعد العلامات التجارية على النمو عبر حملات إبداعية مبنية على البيانات.",
  },
  "بيت الخبرة": {
    industry: "استشارات مالية",
    location: "الخليل، فلسطين",
    size: "10 - 20 موظف",
    about:
      "بيت الخبرة تقدم خدمات استشارية مالية ومحاسبية للشركات والمؤسسات في مختلف القطاعات.",
  },
  "أوج للتعليم": {
    industry: "تعليم وتدريب",
    location: "جنين، فلسطين",
    size: "20 - 50 موظف",
    about:
      "أوج للتعليم مؤسسة تعليمية تقدم برامج تدريبية وتعليمية متنوعة لتطوير مهارات الأفراد.",
  },
};

export const dashboardStats = {
  seeker: [
    { label: "طلبات التوظيف", value: "18" },
    { label: "مقابلات مجدولة", value: "4" },
    { label: "وظائف محفوظة", value: "27" },
  ],
  employer: [
    { label: "وظائف منشورة", value: "12" },
    { label: "طلبات جديدة", value: "86" },
    { label: "معدل التحويل", value: "34%" },
  ],
  admin: [
    { label: "إجمالي المستخدمين", value: "12.4k" },
    { label: "شركات نشطة", value: "420" },
    { label: "بلاغات تحتاج مراجعة", value: "9" },
  ],
};
