import { Metadata } from "next";
import { AnimatedSection, SectionHeading } from "@/components/ui/AnimatedSection";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata: Metadata = {
  title: "Home Valuation",
  description: "Request a confidential opinion of value from a Talvi Realty advisor.",
};

export default function HomeValuePage() {
  return (
    <section className="section-padding">
      <div className="container-talvi">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Home Valuation"
              title="What's Your Property Worth?"
              description="Receive a confidential opinion of value prepared by a Talvi advisor and grounded in current market activity, comparable sales, and the unique characteristics of your property."
            />
            <ul className="mt-8 space-y-3 text-sm text-muted">
              <li>✓ Professional valuation by a licensed agent</li>
              <li>✓ Current market context for your area</li>
              <li>✓ Clear next steps if you decide to move forward</li>
              <li>✓ No obligation</li>
            </ul>
          </AnimatedSection>
          <LeadForm variant="valuation" />
        </div>
      </div>
    </section>
  );
}
