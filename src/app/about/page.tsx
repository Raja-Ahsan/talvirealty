import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AnimatedSection, SectionHeading } from "@/components/ui/AnimatedSection";
import { AGENTS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Talvi Realty — our mission, vision, and commitment to excellence.",
};

export default function AboutPage() {
  return (
    <>
      <section className="section-padding bg-navy text-white">
        <div className="container-talvi max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">About Talvi</p>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-6xl">
            Every Client Deserves a{" "}
            <span className="text-gradient-gold">Trusted Advisor.</span>
          </h1>
          <p className="mt-6 text-lg text-white/70">
            Talvi Realty was founded on a simple conviction: real estate representation
            should be trusted, disciplined, and worthy of the significance of the decisions
            clients make.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-talvi grid gap-12 lg:grid-cols-2">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Mission"
              title="Elevate the Profession"
              description="Talvi Realty exists to elevate the profession of real estate by developing trusted advisors and delivering representation worthy of life's most important investments."
            />
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <SectionHeading
              eyebrow="Vision"
              title="Nation's Most Respected Brokerage"
              description="To become the nation's most respected real estate brokerage by redefining what clients expect from representation and what professionals expect from their brokerage."
            />
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading eyebrow="Leadership" title="Leighton A. Burrey" />
            <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-center">
              <div className="relative aspect-square max-w-md overflow-hidden rounded-2xl">
                <Image
                  src={AGENTS[0].image}
                  alt="Leighton A. Burrey"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-gold">Founder & Broker of Record</p>
                <p className="mt-4 text-muted leading-relaxed">
                  Talvi is led by a founder committed to building a brokerage worthy of its
                  clients and its professionals—where standards are set from the top and held
                  across every transaction.
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-navy hover:text-gold"
                >
                  Contact Leadership <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
