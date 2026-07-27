import { SiteShell } from "@/src/components/layout/site-shell";
import { JobsBrowser } from "@/src/components/jobs/jobs-browser";
import {
  featuredJobs,
  filterCities,
  filterJobTypes,
  filterWorkModes,
  filterExperienceLevels,
  jobCategories,
} from "@/src/lib/mock-data";

export default function JobsPage() {
  return (
    <SiteShell>
      <JobsBrowser
        jobs={featuredJobs}
        cities={filterCities}
        categories={jobCategories.map((c) => c.name)}
        jobTypes={filterJobTypes}
        workModes={filterWorkModes}
        experienceLevels={filterExperienceLevels}
      />
    </SiteShell>
  );
}
