import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COMMUNITIES } from "@/lib/constants";
import { IdxWidget } from "@/components/idx/IdxWidget";
import { AnimatedSection, SectionHeading } from "@/components/ui/AnimatedSection";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return COMMUNITIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const community = COMMUNITIES.find((c) => c.slug === slug);
  if (!community) return { title: "Community Not Found" };
  return {
    title: `${community.name} Real Estate`,
    description: community.description,
  };
}

export default async function CommunityPage({ params }: Props) {
  const { slug } = await params;
  const community = COMMUNITIES.find((c) => c.slug === slug);
  if (!community) notFound();

  return (
    <>
      <section className="relative flex min-h-[50vh] items-end">
        <Image src={community.image} alt={community.name} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 to-transparent" />
        <div className="container-talvi relative z-10 section-padding !pt-32">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold">Community</p>
          <h1 className="mt-2 font-display text-5xl font-bold text-white">{community.name}</h1>
          <p className="mt-4 max-w-xl text-white/70">{community.description}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-talvi grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <AnimatedSection>
              <SectionHeading eyebrow="Overview" title={`Living in ${community.name}`} />
              <p className="mt-4 text-muted leading-relaxed">
                {community.name} offers a distinctive lifestyle in the East Bay with excellent
                schools, convenient amenities, and strong property values. Average home prices
                in the area are around {community.avgPrice}.
              </p>
            </AnimatedSection>
            <AnimatedSection>
              <SectionHeading eyebrow="Market" title="Market Trends" />
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Avg. Price", value: community.avgPrice },
                  { label: "Days on Market", value: "28" },
                  { label: "YoY Change", value: "+4.2%" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-border p-5 text-center">
                    <p className="font-display text-2xl font-bold text-gold">{stat.value}</p>
                    <p className="mt-1 text-xs text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
          <div className="space-y-6">
            <div className="rounded-2xl border border-border p-6">
              <h3 className="font-display font-bold text-navy">Nearby Amenities</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                <li>Top-rated schools</li>
                <li>Parks & trails</li>
                <li>Shopping & dining</li>
                <li>BART access</li>
              </ul>
            </div>
            <Link href="/search-homes" className="block rounded-xl bg-navy py-3 text-center font-semibold text-white hover:bg-navy-light">
              Search {community.name} Homes
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-talvi">
          <SectionHeading eyebrow="Listings" title={`Featured Homes in ${community.name}`} align="center" />
          <div className="mt-10">
            <IdxWidget widget="featuredproperties" />
          </div>
        </div>
      </section>
    </>
  );
}
