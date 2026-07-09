import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/lib/constants";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <article>
      <div className="relative aspect-[21/9] max-h-[480px]">
        <Image src={post.image} alt={post.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 to-transparent" />
        <div className="container-talvi absolute bottom-0 left-0 right-0 p-8">
          <p className="text-xs font-semibold uppercase text-gold">{post.category}</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white md:text-5xl">{post.title}</h1>
          <p className="mt-2 text-sm text-white/60">{post.date}</p>
        </div>
      </div>
      <div className="container-talvi section-padding max-w-3xl">
        <p className="text-lg leading-relaxed text-muted">{post.excerpt}</p>
        <div className="prose mt-8 max-w-none text-muted">
          <p>
            The California real estate market continues to evolve with shifting inventory levels,
            interest rate changes, and strong demand in desirable communities. At Talvi Realty, we
            help clients navigate these dynamics with trusted counsel and disciplined execution.
          </p>
          <p className="mt-4">
            Whether you are buying your first home, upgrading, or investing, understanding local
            market conditions is essential. Contact our team for personalized guidance tailored to
            your goals.
          </p>
        </div>
        {related.length > 0 && (
          <div className="mt-16 border-t border-border pt-12">
            <h2 className="font-display text-xl font-bold text-navy">Related Posts</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="text-navy hover:text-gold">
                  <p className="font-semibold">{r.title}</p>
                  <p className="mt-1 text-sm text-muted">{r.date}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
