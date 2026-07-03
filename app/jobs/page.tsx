import { SiteShell } from "@/src/components/layout/site-shell";
import { JobCard } from "@/src/components/jobs/job-card";
import { SectionHeading } from "@/src/components/ui/section-heading";
import { featuredJobs } from "@/src/lib/mock-data";

export default function JobsPage() {
  return (
    <SiteShell>
      <section className="space-y-8">
        <SectionHeading
          eyebrow="سوق الوظائف"
          title="استعرض الوظائف المفتوحة"
          description="واجهة أساسية لعرض فرص العمل مع ملخصات واضحة وروابط مباشرة إلى صفحة التفاصيل."
        />

        <div className="grid gap-6">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
