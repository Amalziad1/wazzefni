import { ArrowLeft } from "lucide-react";
import { Container } from "@/src/components/ui/container";
import { SectionHeading } from "@/src/components/ui/section-heading";
import { ButtonLink } from "@/src/components/ui/button-link";
import { JobCard } from "@/src/components/jobs/job-card";
import { featuredJobs } from "@/src/lib/mock-data";

export function FeaturedJobs() {
  return (
    <section id="jobs" className="bg-white py-16">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="فرص مميزة"
          title="أحدث الوظائف المضافة"
          description="اطّلع على أبرز الوظائف المتاحة حالياً من شركات موثوقة في مختلف المدن الفلسطينية."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
        <div className="flex justify-center">
          <ButtonLink href="/jobs" variant="secondary" className="gap-2">
            عرض جميع الوظائف
            <ArrowLeft className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
