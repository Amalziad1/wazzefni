import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Bookmark,
  Briefcase,
  Building2,
  FileBarChart,
  FileCheck2,
  FileText,
  LayoutDashboard,
  PlusCircle,
  ScrollText,
  Settings,
  ShieldCheck,
  Sparkles,
  User,
  Users,
} from "lucide-react";

export type DashboardRole = "job-seeker" | "employer" | "admin";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type RoleConfig = {
  title: string;
  subtitle: string;
  badge: string;
  user: {
    name: string;
    email: string;
    initials: string;
  };
  nav: NavItem[];
};

const base = "/dashboard";

export const dashboardConfig: Record<DashboardRole, RoleConfig> = {
  "job-seeker": {
    title: "لوحة الباحث عن عمل",
    subtitle: "تابع طلباتك وفرصك في مكان واحد",
    badge: "باحث عن عمل",
    user: { name: "ليان عبد الله", email: "layan@example.com", initials: "ل ع" },
    nav: [
      { label: "لوحة التحكم", href: `${base}/job-seeker`, icon: LayoutDashboard },
      { label: "ملفي الشخصي", href: `${base}/job-seeker/profile`, icon: User },
      { label: "وظائف موصى بها", href: `${base}/job-seeker/recommended`, icon: Sparkles },
      { label: "الوظائف المحفوظة", href: `${base}/job-seeker/saved`, icon: Bookmark },
      { label: "طلبات التوظيف", href: `${base}/job-seeker/applications`, icon: FileText },
      { label: "السيرة الذاتية", href: `${base}/job-seeker/cv`, icon: ScrollText },
      { label: "الإعدادات", href: `${base}/job-seeker/settings`, icon: Settings },
    ],
  },
  employer: {
    title: "لوحة صاحب العمل",
    subtitle: "أدر وظائفك واستقطب أفضل الكفاءات",
    badge: "صاحب عمل",
    user: { name: "شركة نماء التقنية", email: "hr@namaa.tech", initials: "ن ت" },
    nav: [
      { label: "لوحة التحكم", href: `${base}/employer`, icon: LayoutDashboard },
      { label: "ملف الشركة", href: `${base}/employer/company`, icon: Building2 },
      { label: "نشر وظيفة", href: `${base}/employer/post-job`, icon: PlusCircle },
      { label: "إدارة الوظائف", href: `${base}/employer/jobs`, icon: Briefcase },
      { label: "المتقدمون", href: `${base}/employer/applicants`, icon: Users },
      { label: "التحليلات", href: `${base}/employer/analytics`, icon: BarChart3 },
      { label: "الإعدادات", href: `${base}/employer/settings`, icon: Settings },
    ],
  },
  admin: {
    title: "لوحة الإدارة",
    subtitle: "راقب صحة المنصة وأدر المحتوى",
    badge: "مشرف النظام",
    user: { name: "فريق الإدارة", email: "admin@wazzefni.ps", initials: "و ظ" },
    nav: [
      { label: "لوحة التحكم", href: `${base}/admin`, icon: LayoutDashboard },
      { label: "المستخدمون", href: `${base}/admin/users`, icon: Users },
      { label: "الشركات", href: `${base}/admin/companies`, icon: Building2 },
      { label: "الوظائف", href: `${base}/admin/jobs`, icon: Briefcase },
      { label: "الطلبات", href: `${base}/admin/applications`, icon: FileCheck2 },
      { label: "التقارير", href: `${base}/admin/reports`, icon: FileBarChart },
      { label: "الإعدادات", href: `${base}/admin/settings`, icon: Settings },
    ],
  },
};

export const roleIcon: Record<DashboardRole, LucideIcon> = {
  "job-seeker": User,
  employer: Building2,
  admin: ShieldCheck,
};
