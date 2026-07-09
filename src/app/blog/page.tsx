import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/constants";
import { AnimatedSection, SectionHeading } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Blog",
  description: "Real estate insights, market updates, and guides from Talvi Realty.",
};

export default function BlogPage() {
  return (
    <section className="section-padding">
      <div className="container-talvi">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Insights"
            title="Talvi Realty Blog"
            description="Market updates, buying and selling guides, and community insights."
            align="center"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-2xl border border-border bg-white shadow-soft"
              >
                <div className="relative aspect-[16/10]">
                  <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase text-gold">{post.category}</p>
                  <h2 className="mt-2 font-display text-lg font-bold text-navy group-hover:text-gold">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
                  <p className="mt-4 text-xs text-muted">{post.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
