import type { Job } from "@/src/types/job";

export const featuredJobs: Job[] = [
  {
    id: "product-designer-riyadh",
    title: "مصمم منتجات رقمية",
    company: "شركة نماء التقنية",
    location: "الرياض، السعودية",
    type: "دوام كامل",
    salary: "12,000 - 16,000 ر.س",
    experience: "3 سنوات",
    postedAt: "منذ يومين",
    category: "التصميم",
    summary: "قيادة تجربة المستخدم وتصميم واجهات عربية متقنة لمنتج توظيف سريع النمو.",
    responsibilities: [
      "تصميم تدفقات الاستخدام من الاكتشاف حتى التقديم",
      "التعاون مع فرق المنتج والهندسة لصناعة مكونات قابلة لإعادة الاستخدام",
      "تحسين تجربة الجوال والواجهة العربية RTL",
    ],
    tags: ["Figma", "Design Systems", "RTL"],
  },
  {
    id: "frontend-engineer-remote",
    title: "مهندس واجهات أمامية",
    company: "Bright Stack",
    location: "عن بعد",
    type: "هجين",
    salary: "$2,800 - $3,600",
    experience: "2-4 سنوات",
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
    location: "دبي، الإمارات",
    type: "دوام كامل",
    salary: "9,000 - 11,000 د.إ",
    experience: "4 سنوات",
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
];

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
