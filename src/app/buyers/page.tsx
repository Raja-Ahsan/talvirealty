import { Metadata } from "next";
import Link from "next/link";
import { AnimatedSection, SectionHeading } from "@/components/ui/AnimatedSection";
import { FAQ } from "@/components/forms/FAQ";

export const metadata: Metadata = {
  title: "Buyer's Guide",
  description: "Your complete guide to buying a home in California with Talvi Realty.",
};

const FAQ_BUYER = [
  { q: "How much should I save for a down payment?", a: "Most buyers put down 10-20%, though programs exist for less. We'll help you understand your options." },
  { q: "How long does the buying process take?", a: "Typically 30-60 days from accepted offer to closing, depending on financing and contingencies." },
  { q: "Do I need a pre-approval before searching?", a: "We strongly recommend it. Pre-approval strengthens your offer and clarifies your budget." },
];

export default function BuyersPage() {
  return (
    <section className="section-padding">
      <div className="container-talvi">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Buyers"
            title="Your Complete Buying Guide"
            description="Everything you need to know about purchasing property in California."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { title: "First-Time Buyer", href: "/buyers", desc: "Navigate your first purchase with confidence." },
              { title: "Property Search", href: "/search-homes", desc: "Browse MLS listings across California." },
              { title: "Mortgage Help", href: "/#mortgage", desc: "Understand financing options and payments." },
            ].map((item) => (
              <Link key={item.title} href={item.href} className="rounded-2xl border border-border p-6 hover:border-gold hover:shadow-card">
                <h3 className="font-display font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.desc}</p>
              </Link>
            ))}
          </div>
          <div className="mt-16">
            <h3 className="font-display text-2xl font-bold text-navy">Buyer FAQ</h3>
            <div className="mt-6">
              <FAQ items={FAQ_BUYER} />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
