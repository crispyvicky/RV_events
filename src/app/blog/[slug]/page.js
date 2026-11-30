import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/site/Reveal";
import {
  getBlogs,
  getPublishedBlogBySlug,
} from "@/lib/blogs";
import { SITE } from "@/lib/constants";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export async function generateStaticParams() {
  const blogs = await getBlogs({ publishedOnly: true });
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPublishedBlogBySlug(slug);
  if (!post) return {};
  return pageMeta({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPublishedBlogBySlug(slug);
  if (!post) notFound();

  const origin = (SITE.url || "https://rvevents.co").replace(/\/$/, "");
  const paragraphs = String(post.content || "")
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.seoDescription || post.excerpt,
      image: [post.coverImage],
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      author: { "@type": "Organization", name: SITE.name },
      publisher: {
        "@type": "Organization",
        name: SITE.name,
        logo: { "@type": "ImageObject", url: `${origin}/brand/rv-favicon.svg` },
      },
      mainEntityOfPage: `${origin}/blog/${post.slug}`,
      keywords: (post.tags || []).join(", "),
      articleSection: post.category,
    },
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
  ];

  return (
    <article className="pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative min-h-[55vh] overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-[900px] items-end px-6 pb-14 md:px-10">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.22em] text-[var(--color-accent-soft)]">
              {post.category}
              {post.publishedAt
                ? ` · ${new Date(post.publishedAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}`
                : ""}
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
              {post.title}
            </h1>
          </div>
        </div>
      </section>

      <section className="section-pad !pt-14">
        <Reveal>
          <p className="mx-auto max-w-[720px] font-body text-lg leading-relaxed text-[var(--color-fog-muted)]">
            {post.excerpt}
          </p>
        </Reveal>
        <div className="mx-auto mt-10 max-w-[720px] space-y-6">
          {paragraphs.map((p) => (
            <p
              key={p.slice(0, 32)}
              className="font-body text-base leading-relaxed text-[var(--color-fog)] md:text-lg"
            >
              {p}
            </p>
          ))}
        </div>

        {(post.tags || []).length > 0 && (
          <div className="mx-auto mt-12 flex max-w-[720px] flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="border border-[var(--color-line)] px-3 py-1 font-body text-[10px] uppercase tracking-[0.18em] text-[var(--color-stone)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mx-auto mt-14 flex max-w-[720px] flex-wrap gap-4">
          <Link href="/get-quote" className="btn-primary">
            Get a quotation
          </Link>
          <Link href="/blog" className="btn-ghost">
            All articles
          </Link>
        </div>
      </section>
    </article>
  );
}
