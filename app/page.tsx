import { SiteHeader } from "@/src/components/layout/site-header";
import { SiteFooter } from "@/src/components/layout/site-footer";
import { Hero } from "@/src/components/landing/hero";
import { Categories } from "@/src/components/landing/categories";
import { ForSeekers } from "@/src/components/landing/for-seekers";
import { ForEmployers } from "@/src/components/landing/for-employers";
import { FeaturedJobs } from "@/src/components/landing/featured-jobs";
import { Companies } from "@/src/components/landing/companies";
import { HowItWorks } from "@/src/components/landing/how-it-works";
import { CtaSection } from "@/src/components/landing/cta";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Categories />
        <ForSeekers />
        <FeaturedJobs />
        <ForEmployers />
        <Companies />
        <HowItWorks />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
