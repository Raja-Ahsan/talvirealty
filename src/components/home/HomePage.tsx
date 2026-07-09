import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Target,
  Users,
  Search,
  MapPin,
  Star,
  ArrowUpRight,
} from "lucide-react";
import { HeroSection } from "@/components/hero/HeroSection";
import {
  AnimatedSection,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { SafeImage } from "@/components/ui/SafeImage";
import { PropertySearchBar } from "@/components/search/PropertySearchBar";
import { IdxWidget } from "@/components/idx/IdxWidget";
import { MortgageCalculator } from "@/components/forms/MortgageCalculator";
import { LeadForm } from "@/components/forms/LeadForm";
import { FAQ } from "@/components/forms/FAQ";
import {
  AGENTS,
  COMMUNITIES,
  TESTIMONIALS,
  FAQ_ITEMS,
  BLOG_POSTS,
  SITE,
  IDX,
  IMAGES,
} from "@/lib/constants";

const DIFFERENCES = [
  {
    num: "01",
    title: "Trusted Counsel",
    tagline: "Advise before you sell.",
    desc: "Clients deserve thoughtful guidance, sound judgment, and representation that places their interests first.",
    icon: Shield,
  },
  {
    num: "02",
    title: "Disciplined Execution",
    tagline: "Preparation wins.",
    desc: "Every negotiation, contract, and closing deserves precision, responsiveness, and disciplined execution.",
    icon: Target,
  },
  {
    num: "03",
    title: "Lasting Relationships",
    tagline: "Trust compounds.",
    desc: "We measure success by the confidence we earn and relationships that continue long after the transaction.",
    icon: Users,
  },
];

const BUY_STEPS = [
  { step: "01", title: "Define Priorities", desc: "Clarify timeline, budget, and what success looks like." },
  { step: "02", title: "Build Strategy", desc: "A plan informed by pricing, inventory, and market conditions." },
  { step: "03", title: "Negotiate", desc: "Offer terms grounded in current market data." },
  { step: "04", title: "Due Diligence", desc: "Inspections, disclosures, and contract milestones." },
  { step: "05", title: "Close", desc: "Managed closing with communication through completion." },
];

const SELL_STEPS = [
  { step: "01", title: "Valuation", desc: "Understand your property's market position." },
  { step: "02", title: "Preparation", desc: "Strategic staging and positioning for maximum appeal." },
  { step: "03", title: "Marketing", desc: "Professional photography, MLS, and targeted exposure." },
  { step: "04", title: "Negotiation", desc: "Protect your interests through pricing and terms." },
  { step: "05", title: "Closing", desc: "Seamless coordination through funding and keys." },
];

export function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Services showcase */}
      <section className="section-padding">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Services"
              title="One Standard. Residential and Commercial."
              description="Professional representation for buyers, sellers, businesses, and investors."
              align="center"
            />
            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              <Link href="/residential" className="group relative overflow-hidden rounded-2xl">
                <div className="relative aspect-[16/10]">
                  <SafeImage
                    src={IMAGES.services.residential}
                    alt="Residential real estate"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">01 — Residential</p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
                      Representation for buyers and sellers of homes
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white">
                      View residential <ArrowUpRight className="h-4 w-4 text-gold" />
                    </span>
                  </div>
                </div>
              </Link>
              <Link href="/commercial" className="group relative overflow-hidden rounded-2xl">
                <div className="relative aspect-[16/10]">
                  <SafeImage
                    src={IMAGES.services.commercial}
                    alt="Commercial real estate"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">02 — Commercial</p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
                      Representation for businesses and investors
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white">
                      View commercial <ArrowUpRight className="h-4 w-4 text-gold" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Property Search */}
      <section id="search" className="section-padding bg-gray-50">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Property Search"
              title="Find Your Perfect Home"
              description="Search California MLS listings with advanced filters, map search, and saved favorites."
              align="center"
            />
            <div className="mt-10">
              <PropertySearchBar variant="inline" />
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-6">
              <a href={IDX.basicSearch} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-navy hover:text-gold">
                Basic Search →
              </a>
              <a href={IDX.advancedSearch} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-navy hover:text-gold">
                Advanced Filters →
              </a>
              <a href={IDX.mapSearch} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-navy hover:text-gold">
                Map Search →
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="section-padding">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Featured"
              title="Home Listings"
              description="Browse available residential listings through Talvi Realty's IDX-powered MLS search."
              align="center"
            />
            <div className="mt-12">
              <IdxWidget widget="featuredproperties" showFallback />
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/search-homes"
                className="inline-flex items-center gap-2 rounded-xl bg-navy px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
              >
                View All Listings
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Communities */}
      <section className="section-padding bg-navy text-white">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Communities"
              title="Featured Neighborhoods"
              description="Explore the Bay Area's most desirable communities."
              align="center"
              light
            />
            <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {COMMUNITIES.map((c) => (
                <StaggerItem key={c.slug}>
                  <Link
                    href={`/communities/${c.slug}`}
                    className="group block overflow-hidden rounded-2xl bg-white/5 transition-transform hover:-translate-y-1"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <SafeImage
                        src={c.image}
                        alt={c.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <p className="font-display text-xl font-bold">{c.name}</p>
                        <p className="text-sm text-gold">Avg. {c.avgPrice}</p>
                      </div>
                    </div>
                    <p className="p-4 text-sm text-white/60">{c.description}</p>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Talvi */}
      <section className="section-padding">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading eyebrow="The Talvi Difference" title="Representation Built on Principles" />
            <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-3">
              {DIFFERENCES.map((d) => (
                <StaggerItem key={d.title}>
                  <div className="h-full rounded-2xl border border-border bg-white p-8 shadow-soft transition-shadow hover:shadow-card">
                    <d.icon className="h-8 w-8 text-gold" />
                    <p className="mt-4 font-display text-sm font-bold text-gold">{d.num}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-navy">{d.title}</h3>
                    <p className="mt-2 font-semibold text-navy">{d.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{d.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </AnimatedSection>
        </div>
      </section>

      {/* Agents */}
      <section className="section-padding bg-gray-50">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Our Team"
              title="Meet Our Agents"
              description="Trusted advisors committed to raising the standard of real estate representation."
              align="center"
            />
            <StaggerGrid className="mt-12 grid gap-8 md:grid-cols-3">
              {AGENTS.map((agent) => (
                <StaggerItem key={agent.name}>
                  <div className="overflow-hidden rounded-2xl bg-white shadow-card">
                    <div className="relative aspect-[4/5]">
                      <SafeImage
                        src={agent.image}
                        alt={agent.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold text-navy">{agent.name}</h3>
                      <p className="text-sm text-gold">{agent.role}</p>
                      <p className="mt-3 text-sm text-muted">{agent.bio}</p>
                      <Link href="/contact" className="mt-4 inline-flex text-sm font-semibold text-navy hover:text-gold">
                        Contact Agent →
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </AnimatedSection>
        </div>
      </section>

      {/* Buying Process */}
      <section className="section-padding">
        <div className="container-talvi">
          <AnimatedSection>
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <SafeImage
                  src={IMAGES.hero.property2}
                  alt="Buying a home"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div>
                <SectionHeading
                  eyebrow="Buyers"
                  title="Property Buying Process"
                  description="A structured process designed to reduce uncertainty."
                />
                <div className="mt-8 space-y-3">
                  {BUY_STEPS.map((s) => (
                    <div key={s.step} className="flex gap-4 rounded-xl border border-border p-4">
                      <span className="font-display text-sm font-bold text-gold">{s.step}</span>
                      <div>
                        <h4 className="font-display font-bold text-navy">{s.title}</h4>
                        <p className="mt-0.5 text-sm text-muted">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/buyers" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-dark">
                  Full Buying Guide <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Selling Process */}
      <section className="section-padding bg-gray-50">
        <div className="container-talvi">
          <AnimatedSection>
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <SectionHeading
                  eyebrow="Sellers"
                  title="Property Selling Process"
                  description="Professional representation from valuation through closing."
                />
                <div className="mt-8 space-y-3">
                  {SELL_STEPS.map((s) => (
                    <div key={s.step} className="flex gap-4 rounded-xl border border-border bg-white p-4">
                      <span className="font-display text-sm font-bold text-gold">{s.step}</span>
                      <div>
                        <h4 className="font-display font-bold text-navy">{s.title}</h4>
                        <p className="mt-0.5 text-sm text-muted">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/sellers" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-dark">
                  Full Selling Guide <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <SafeImage
                  src={IMAGES.hero.property3}
                  alt="Selling a home"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Mortgage Calculator */}
      <section id="mortgage" className="section-padding">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Financing"
              title="Mortgage Calculator"
              description="Estimate your monthly payment and plan your purchase with confidence."
              align="center"
            />
            <div className="mt-10">
              <MortgageCalculator />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Home Valuation */}
      <section className="section-padding bg-navy">
        <div className="container-talvi">
          <AnimatedSection>
            <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
              <div className="relative hidden overflow-hidden rounded-2xl lg:block">
                <div className="relative aspect-[4/5]">
                  <SafeImage
                    src={IMAGES.hero.main}
                    alt="Home valuation"
                    fill
                    className="object-cover"
                    sizes="50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
                </div>
              </div>
              <div>
                <SectionHeading
                  eyebrow="Property Valuation"
                  title="What's Your Property Worth?"
                  description="Receive a confidential opinion of value prepared by a Talvi advisor and grounded in current market activity."
                  light
                />
                <div className="mt-8">
                  <LeadForm variant="valuation" />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading eyebrow="Testimonials" title="What Our Clients Say" align="center" />
            <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <StaggerItem key={t.author}>
                  <div className="h-full rounded-2xl border border-border bg-white p-8 shadow-soft">
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted">&ldquo;{t.quote}&rdquo;</p>
                    <p className="mt-6 font-display font-bold text-navy">{t.author}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </AnimatedSection>
        </div>
      </section>

      {/* Blog */}
      <section className="section-padding bg-gray-50">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading eyebrow="Insights" title="Latest From Our Blog" align="center" />
            <StaggerGrid className="mt-12 grid gap-8 md:grid-cols-3">
              {BLOG_POSTS.map((post) => (
                <StaggerItem key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="group block overflow-hidden rounded-2xl bg-white shadow-soft">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <SafeImage
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-gold">{post.category}</p>
                      <h3 className="mt-2 font-display text-lg font-bold text-navy group-hover:text-gold">{post.title}</h3>
                      <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
                      <p className="mt-4 text-xs text-muted">{post.date}</p>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
            <div className="mt-8 text-center">
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold">
                View All Posts <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="container-talvi">
          <AnimatedSection>
            <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" align="center" />
            <div className="mx-auto mt-12 max-w-3xl">
              <FAQ items={FAQ_ITEMS} />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact */}
      <section className="section-padding bg-gray-50">
        <div className="container-talvi">
          <AnimatedSection>
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <SectionHeading
                  eyebrow="Contact"
                  title="Let's Start a Conversation"
                  description="Share a few details about what you're considering. We'd love to hear from you."
                />
                <div className="mt-8 space-y-4 text-sm">
                  <p className="flex items-center gap-3 text-muted">
                    <MapPin className="h-5 w-5 shrink-0 text-gold" />
                    {SITE.address}, {SITE.city}, {SITE.state} {SITE.zip}
                  </p>
                  <p>
                    <a href={`tel:${SITE.phoneTel}`} className="text-navy hover:text-gold">{SITE.phone}</a>
                  </p>
                  <p>
                    <a href={`mailto:${SITE.email}`} className="text-navy hover:text-gold">{SITE.email}</a>
                  </p>
                </div>
                <div className="mt-8 overflow-hidden rounded-2xl border border-border shadow-soft">
                  <iframe
                    title="Talvi Realty Office Location"
                    src="https://maps.google.com/maps?q=4+Orinda+Way+Suite+110-D+Orinda+CA+94563&output=embed"
                    width="100%"
                    height="280"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
              <LeadForm variant="contact" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-navy-dark text-white">
        <div className="container-talvi text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              Representation Worthy of Your <span className="text-gradient-gold">Trust.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-white/60">
              Whether you&apos;re buying property or building a career, Talvi Realty is committed to raising the standard of real estate representation.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/search-homes" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gold px-8 font-semibold text-white">
                <Search className="h-4 w-4" /> Search Homes
              </Link>
              <Link href="/contact" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-8 font-semibold text-white hover:bg-white/10">
                Contact Talvi
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
