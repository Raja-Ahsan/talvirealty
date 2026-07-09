import { Metadata } from "next";
import Link from "next/link";
import { AnimatedSection, SectionHeading } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Commercial Real Estate",
  description: "Commercial brokerage services for businesses, owners, investors, and tenants.",
};

const SECTORS = [
  { title: "Office", desc: "Office acquisitions, leasing, and tenant representation." },
  { title: "Retail", desc: "Retail leasing, acquisitions, and disposition services." },
  { title: "Industrial", desc: "Industrial, warehouse, flex, and light industrial transactions." },
  { title: "Mixed-use", desc: "Mixed-use buildings combining residential, retail, and office." },
];

export default function CommercialPage() {
  return (
    <>
      <section className="section-padding bg-navy text-white">
        <div className="container-talvi">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Commercial</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold md:text-5xl">
            Commercial Real Estate Brokerage Services
          </h1>
          <div className="mt-8 flex gap-3">
            <Link href="/contact" className="rounded-xl bg-gold px-6 py-3 font-semibold text-white">
              Schedule Consultation
            </Link>
            <Link href="/investment" className="rounded-xl border border-white/25 px-6 py-3 font-semibold text-white">
              Investment Properties
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading eyebrow="Sectors" title="Commercial Property Types" />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {SECTORS.map((s) => (
                <div key={s.title} className="rounded-2xl border border-border p-8">
                  <h3 className="font-display text-xl font-bold text-navy">{s.title}</h3>
                  <p className="mt-3 text-muted">{s.desc}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
