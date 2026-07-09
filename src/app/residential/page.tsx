import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { AnimatedSection, SectionHeading } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Residential Real Estate",
  description: "Professional representation for residential buyers and sellers throughout California.",
};

const STEPS = [
  "Define what matters",
  "Build the strategy",
  "Strategy & negotiation",
  "Diligence",
  "Close with confidence",
];

export default function ResidentialPage() {
  return (
    <>
      <section className="section-padding bg-navy text-white">
        <div className="container-talvi">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Residential</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold md:text-5xl">
            Representation for Residential Buyers and Sellers
          </h1>
          <p className="mt-5 max-w-2xl text-white/70">
            Buying or selling a home is one of the largest financial decisions most people make.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/search-homes" className="rounded-xl bg-gold px-6 py-3 font-semibold text-white">
              Search Homes
            </Link>
            <Link href="/contact" className="rounded-xl border border-white/25 px-6 py-3 font-semibold text-white hover:bg-white/10">
              Schedule Consultation
            </Link>
            <Link href="/home-value" className="rounded-xl border border-white/25 px-6 py-3 font-semibold text-white hover:bg-white/10">
              Get Home Value
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading eyebrow="The Process" title="A Structured Process" />
            <div className="mt-10 grid gap-4 md:grid-cols-5">
              {STEPS.map((step, i) => (
                <div key={step} className="rounded-xl border border-border p-5 text-center">
                  <p className="font-display text-sm font-bold text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-navy">{step}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-talvi">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=600&fit=crop"
              alt="Residential neighborhood"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
