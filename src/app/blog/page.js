import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/site/Reveal";
import { getBlogs } from "@/lib/blogs";
import { SITE } from "@/lib/constants";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Blog",
  description: `Event planning guides for Hyderabad and Kakinada — weddings, corporate gatherings, budgets, and production tips from ${SITE.name}.`,
  path: "/blog",
});

export default async function BlogIndexPage() {
  const blogs = await getBlogs({ publishedOnly: true });

  return (
    <div className="pt-28">
      <section className="section-pad !pb-12">
        <Reveal>
          <p className="font-body text-xs uppercase tracking-[0.28em] text-[var(--color-stone)]">
            Journal
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl md:text-6xl">
            Guides for celebrations that feel intentional
          </h1>
          <p className="mt-6 max-w-2xl font-body text-[var(--color-fog-muted)]">
            Practical planning notes for Hyderabad &amp; Kakinada — written to
            help you decide with clarity.
          </p>
        </Reveal>
      </section>

      <section className="section-pad !pt-0">
        <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.05}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block"
                data-cursor="Read"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-ink-soft)]">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <p className="mt-5 font-body text-[10px] uppercase tracking-[0.22em] text-[var(--color-accent-soft)]">
                  {post.category}
                  {post.publishedAt
                    ? ` · ${new Date(post.publishedAt).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}`
                    : ""}
                </p>
                <h2 className="mt-2 font-display text-2xl leading-snug md:text-3xl">
                  {post.title}
                </h2>
                <p className="mt-3 font-body text-sm leading-relaxed text-[var(--color-fog-muted)]">
                  {post.excerpt}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
