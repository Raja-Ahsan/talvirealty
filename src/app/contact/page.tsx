import { Metadata } from "next";
import { AnimatedSection, SectionHeading } from "@/components/ui/AnimatedSection";
import { LeadForm } from "@/components/forms/LeadForm";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Talvi Realty to discuss your property goals and opportunities.",
};

export default function ContactPage() {
  return (
    <section className="section-padding">
      <div className="container-talvi">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Talk About Your Next Transaction"
            description="Share a few details about what you're considering. Connect with TALVI to discuss your property goals."
          />
        </AnimatedSection>
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl border border-border p-6">
              <p className="text-sm font-semibold text-navy">Email</p>
              <a href={`mailto:${SITE.email}`} className="text-gold hover:underline">
                {SITE.email}
              </a>
            </div>
            <div className="rounded-2xl border border-border p-6">
              <p className="text-sm font-semibold text-navy">Phone</p>
              <a href={`tel:${SITE.phoneTel}`} className="text-gold hover:underline">
                {SITE.phone}
              </a>
            </div>
            <div className="rounded-2xl border border-border p-6">
              <p className="text-sm font-semibold text-navy">Office</p>
              <p className="text-muted">
                {SITE.address}
                <br />
                {SITE.city}, {SITE.state} {SITE.zip}
              </p>
            </div>
            <iframe
              title="Office map"
              src="https://maps.google.com/maps?q=4+Orinda+Way+Suite+110-D+Orinda+CA+94563&output=embed"
              width="100%"
              height="300"
              className="rounded-2xl border border-border"
              style={{ border: 0 }}
              loading="lazy"
            />
          </div>
          <LeadForm variant="consultation" />
        </div>
      </div>
    </section>
  );
}
