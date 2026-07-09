import { Metadata } from "next";
import { Search } from "lucide-react";
import { AnimatedSection, SectionHeading } from "@/components/ui/AnimatedSection";
import { PropertySearchBar } from "@/components/search/PropertySearchBar";
import { IdxWidget } from "@/components/idx/IdxWidget";
import { IDX } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Search Homes",
  description:
    "Search available residential listings across California using Talvi Realty's IDX-powered MLS property search.",
};

export default function SearchHomesPage() {
  return (
    <>
      <section className="section-padding bg-navy text-white">
        <div className="container-talvi">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Residential Search
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-6xl">
            Search <span className="text-gradient-gold">Homes</span>
          </h1>
          <p className="mt-5 max-w-2xl text-white/70">
            Search available residential listings using Talvi Realty&apos;s IDX property search.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={IDX.basicSearch}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-gold px-6 font-semibold text-white"
            >
              <Search className="h-4 w-4" />
              Basic Search
            </a>
            <a
              href={IDX.advancedSearch}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/25 px-6 font-semibold text-white hover:bg-white/10"
            >
              Advanced Search
            </a>
            <a
              href={IDX.mapSearch}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/25 px-6 font-semibold text-white hover:bg-white/10"
            >
              Map Search
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-talvi">
          <PropertySearchBar variant="inline" />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading
              eyebrow="MLS Listings"
              title="Featured Properties"
              align="center"
            />
            <div className="mt-12">
              <IdxWidget widget="featuredproperties" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-talvi rounded-2xl border border-border bg-white p-8 text-sm text-muted">
          <p className="font-display text-xs font-bold uppercase tracking-wider text-gold">
            Brokerage Disclosure
          </p>
          <p className="mt-3 text-navy">Talvi Realty, Inc.</p>
          <p>California Real Estate Brokerage · DRE #02441845</p>
        </div>
      </section>
    </>
  );
}
