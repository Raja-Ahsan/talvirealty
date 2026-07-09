import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnimatedSection, SectionHeading } from "@/components/ui/AnimatedSection";
import { AGENTS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Agents",
  description: "Meet the Talvi Realty team of trusted real estate advisors.",
};

export default function AgentsPage() {
  return (
    <section className="section-padding">
      <div className="container-talvi">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Our Team"
            title="Meet Our Agents"
            description="Trusted advisors committed to raising the standard of real estate representation."
            align="center"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {AGENTS.map((agent) => (
              <div key={agent.name} className="overflow-hidden rounded-2xl bg-white shadow-card">
                <div className="relative aspect-[4/5]">
                  <Image src={agent.image} alt={agent.name} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h2 className="font-display text-xl font-bold text-navy">{agent.name}</h2>
                  <p className="text-sm text-gold">{agent.role}</p>
                  <p className="mt-3 text-sm text-muted">{agent.bio}</p>
                  <Link href="/contact" className="mt-4 inline-block text-sm font-semibold text-navy hover:text-gold">
                    Schedule Appointment →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
