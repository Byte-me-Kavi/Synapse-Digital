"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/blog";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Blog listing with client-side search and category filter. */
export default function BlogIndex({ posts }: { posts: PostMeta[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => ["All", ...Array.from(new Set(posts.map((p) => p.category)))], [posts]);

  const q = query.trim().toLowerCase();
  const visible = posts.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      (!q || [p.title, p.description, p.category, ...p.tags].join(" ").toLowerCase().includes(q))
  );

  if (posts.length === 0) {
    return (
      <section className="py-24">
        <div className="container-x text-center">
          <p className="text-lg text-muted">Our first articles are on the way. Check back soon.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  category === c ? "border-transparent bg-fg text-bg" : "border-line text-muted hover:text-fg"
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="relative block md:w-72">
            <span className="sr-only">Search articles</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              className="w-full rounded-full border border-line bg-bg-soft py-2.5 pl-10 pr-4 text-sm text-fg placeholder:text-subtle focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15"
            />
          </label>
        </div>

        {visible.length === 0 ? (
          <p className="py-16 text-center text-muted">No articles match your search.</p>
        ) : (
          <motion.ul layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((p) => (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <Link
                    href={`/blog/${p.slug}`}
                    className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-7 shadow-[var(--shadow-card)] transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-line-strong"
                  >
                    <div className="mb-8 flex items-center justify-between">
                      <span className="eyebrow text-accent-text">{p.category}</span>
                      <ArrowUpRight className="h-4 w-4 text-subtle transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                    </div>
                    <h2 className="text-xl font-medium leading-snug tracking-[-0.02em] text-fg">
                      {p.draft && (
                        <span className="mr-2 rounded-full bg-amber-500/15 px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                          Draft
                        </span>
                      )}
                      {p.title}
                    </h2>
                    <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{p.description}</p>
                    <p className="mt-6 text-xs text-subtle">
                      <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingMinutes} min read
                    </p>
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>
    </section>
  );
}
