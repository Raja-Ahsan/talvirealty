import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMMUNITIES } from "@/lib/constants";
import { AnimatedSection, SectionHeading } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Communities",
  description: "Explore featured Bay Area communities with Talvi Realty.",
};

export default function CommunitiesPage() {
  return (
    <section className="section-padding">
      <div className="container-talvi">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Communities"
            title="Explore Neighborhoods"
            description="Discover the lifestyle, schools, and market trends in Bay Area communities."
            align="center"
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {COMMUNITIES.map((c) => (
              <Link
                key={c.slug}
                href={`/communities/${c.slug}`}
                className="group overflow-hidden rounded-2xl border border-border bg-white shadow-soft"
              >
                <div className="relative aspect-[16/9]">
                  <Image src={c.image} alt={c.name} fill className="object-cover transition-transform group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h2 className="font-display text-2xl font-bold text-navy">{c.name}</h2>
                  <p className="mt-1 text-sm text-gold">Average price: {c.avgPrice}</p>
                  <p className="mt-3 text-muted">{c.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
