import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import ShareLinks from "@/components/blog/ShareLinks";
import CTASection from "@/components/ui/CTASection";
import { AUTHORS, getAllPosts, getPost, getRelatedPosts } from "@/lib/blog";
import { formatDate } from "@/lib/format";
import { ORG_ID, SITE_NAME, absoluteUrl, breadcrumbTrail, buildMetadata, graph } from "@/lib/seo";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const author = AUTHORS[post.author] ?? AUTHORS["synapse-team"];
  const meta = buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated ?? post.date,
    authors: [author.name],
  });
  return post.draft ? { ...meta, robots: { index: false, follow: false } } : meta;
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const author = AUTHORS[post.author] ?? AUTHORS["synapse-team"];
  const related = getRelatedPosts(post);
  const url = absoluteUrl(`/blog/${post.slug}`);

  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbTrail([
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: post.title,
            description: post.description,
            url,
            mainEntityOfPage: url,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            image: absoluteUrl("/og-image.png"),
            articleSection: post.category,
            keywords: post.tags.join(", "),
            author:
              post.author === "synapse-team"
                ? { "@id": ORG_ID }
                : { "@type": "Person", name: author.name, jobTitle: author.role, ...(author.url?.startsWith("http") ? { url: author.url } : {}) },
            publisher: { "@id": ORG_ID },
          }
        )}
      />

      <article>
        {/* Header */}
        <header className="relative overflow-hidden">
          <div aria-hidden className="bg-grid absolute inset-0" />
          <div className="container-x relative pb-12 pt-32 md:pt-40">
            <div className="mx-auto max-w-3xl">
              <Link href="/blog" className="group mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                All articles
              </Link>
              {post.draft && (
                <p className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-300">
                  Draft: only visible in development. Review it, then set <code>draft: false</code> to publish.
                </p>
              )}
              <p className="eyebrow mb-5 text-accent-text">{post.category}</p>
              <h1 className="text-4xl font-medium leading-[1.08] tracking-[-0.035em] text-fg md:text-5xl lg:text-[3.4rem]">
                {post.title}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted md:text-xl">{post.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-muted">
                <span>
                  By{" "}
                  {author.url ? (
                    <a
                      href={author.url}
                      {...(author.url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="font-medium text-fg hover:text-accent-text"
                    >
                      {author.name}
                    </a>
                  ) : (
                    <span className="font-medium text-fg">{author.name}</span>
                  )}
                </span>
                <span>
                  Published <time dateTime={post.date}>{formatDate(post.date)}</time>
                </span>
                {post.updated && post.updated !== post.date && (
                  <span>
                    Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </span>
                )}
                <span>{post.readingMinutes} min read</span>
              </div>
            </div>
          </div>
        </header>

        {/* Body */}
        <div className="container-x pb-20">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1fr_220px]">
            <div className="article-prose min-w-0" dangerouslySetInnerHTML={{ __html: post.html }} />

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-8">
                {post.headings.length > 1 && (
                  <nav aria-label="On this page">
                    <p className="eyebrow mb-4">On this page</p>
                    <ul className="space-y-2 border-l border-line">
                      {post.headings.map((h) => (
                        <li key={h.id}>
                          <a href={`#${h.id}`} className="-ml-px block border-l border-transparent pl-4 text-sm leading-snug text-subtle hover:border-accent hover:text-fg">
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
                <div>
                  <p className="eyebrow mb-4">Share</p>
                  <ShareLinks url={url} title={post.title} />
                </div>
              </div>
            </aside>
          </div>

          {/* Footer of article: services, share (mobile), author */}
          <div className="mx-auto mt-14 max-w-3xl space-y-10">
            {post.services.length > 0 && (
              <div className="rounded-3xl border border-line bg-bg-soft p-6 md:p-8">
                <p className="mb-4 text-lg font-medium text-fg">How {SITE_NAME} can help</p>
                <ul className="flex flex-wrap gap-2">
                  {post.services.map((s) => (
                    <li key={s.href + s.label}>
                      <Link
                        href={s.href}
                        className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-2 text-sm text-fg transition-colors hover:border-transparent hover:bg-accent hover:text-on-accent"
                      >
                        {s.label}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="lg:hidden">
              <p className="eyebrow mb-4">Share this article</p>
              <ShareLinks url={url} title={post.title} />
            </div>

            <div className="flex items-center gap-4 border-t border-line pt-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-gradient font-medium text-paper">
                {author.name.charAt(0)}
              </span>
              <div>
                <p className="font-medium text-fg">{author.name}</p>
                <p className="text-sm text-muted">{author.role}</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line bg-bg-soft py-20">
          <div className="container-x">
            <h2 className="mb-10 text-3xl font-medium tracking-[-0.03em] text-fg">Related articles</h2>
            <ul className="grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/blog/${r.slug}`}
                    className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-line-strong"
                  >
                    <span className="eyebrow mb-4 text-accent-text">{r.category}</span>
                    <span className="flex-1 text-lg font-medium leading-snug text-fg">{r.title}</span>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted group-hover:text-fg">
                      Read article <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTASection
        lead="Want Help With"
        accent="Your Website"
        trail="?"
        description="Get a free consultation and a clear plan for your business."
        primary={{ label: "Start Your Project", href: "/contact" }}
        secondary={{ label: "See Our Work", href: "/projects" }}
      />
    </>
  );
}
