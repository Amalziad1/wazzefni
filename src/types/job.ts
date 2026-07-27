export type WorkMode = "عن بعد" | "من المقر" | "هجين";

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  city: string;
  type: string;
  workMode: WorkMode;
  salary: string;
  salaryMin: number;
  salaryMax: number;
  experience: string;
  experienceLevel: "مبتدئ" | "متوسط" | "خبير";
  postedAt: string;
  category: string;
  summary: string;
  description?: string;
  responsibilities: string[];
  requirements?: string[];
  benefits?: string[];
  skills?: string[];
  tags: string[];
};
