import { Metadata } from "next";
import Link from "next/link";
import { AnimatedSection, SectionHeading } from "@/components/ui/AnimatedSection";
import { LeadForm } from "@/components/forms/LeadForm";
import { FAQ } from "@/components/forms/FAQ";

export const metadata: Metadata = {
  title: "Seller's Guide",
  description: "Sell your property with professional representation from Talvi Realty.",
};

const FAQ_SELLER = [
  { q: "How do you determine listing price?", a: "We analyze comparable sales, market conditions, and your property's unique features to recommend a strategic price." },
  { q: "What marketing do you provide?", a: "Professional photography, MLS exposure, digital marketing, and targeted outreach to qualified buyers." },
  { q: "How long will it take to sell?", a: "Timeline varies by market conditions, pricing, and property condition. We'll set clear expectations upfront." },
];

export default function SellersPage() {
  return (
    <section className="section-padding">
      <div className="container-talvi">
        <div className="grid gap-12 lg:grid-cols-2">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Sellers"
              title="Sell With Confidence"
              description="Professional marketing, strategic pricing, and disciplined negotiation to maximize your outcome."
            />
            <div className="mt-8 space-y-4">
              <Link href="/home-value" className="block rounded-xl bg-navy p-5 text-white hover:bg-navy-light">
                <p className="font-semibold">Get Home Valuation →</p>
                <p className="mt-1 text-sm text-white/60">Request a confidential opinion of value</p>
              </Link>
            </div>
            <div className="mt-12">
              <FAQ items={FAQ_SELLER} />
            </div>
          </AnimatedSection>
          <LeadForm variant="valuation" />
        </div>
      </div>
    </section>
  );
}
