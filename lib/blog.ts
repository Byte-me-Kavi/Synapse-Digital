import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";

/**
 * Markdown blog. Each post is a file in content/blog/<slug>.md with front matter:
 *
 *   title, description, date (YYYY-MM-DD), updated?, author?, category,
 *   tags?, services? ([{ label, href }]), draft? (true hides it in production)
 *
 * Drafts are visible only in development (`npm run dev`) so they can be reviewed.
 */

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const SHOW_DRAFTS = process.env.NODE_ENV === "development";

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  category: string;
  tags: string[];
  services: { label: string; href: string }[];
  draft: boolean;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  html: string;
  headings: { id: string; text: string }[];
}

export const AUTHORS: Record<string, { name: string; role: string; url?: string }> = {
  "synapse-team": { name: "Synapse Digital Team", role: "Web development & digital marketing", url: "/about" },
  "kavisha-trishan": { name: "Kavisha Trishan", role: "Director & CTO", url: "https://kavishatrishan.me" },
  "hasindu-bandara": { name: "Hasindu Bandara", role: "Director & CEO" },
  "sandun-kavindu": { name: "Sandun Kavindu", role: "Director & CRO" },
};

/** Turn rendered inline HTML back into plain text (for ids and the table of contents). */
const toPlainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

function readFiles() {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    // README.md (instructions) and _files are not posts
    .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md" && !f.startsWith("_"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const words = content.split(/\s+/).filter(Boolean).length;
      const meta: PostMeta = {
        slug,
        title: String(data.title ?? slug),
        description: String(data.description ?? ""),
        date: String(data.date ?? "1970-01-01"),
        updated: data.updated ? String(data.updated) : undefined,
        author: String(data.author ?? "synapse-team"),
        category: String(data.category ?? "General"),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        services: Array.isArray(data.services) ? data.services : [],
        draft: Boolean(data.draft),
        readingMinutes: Math.max(1, Math.round(words / 220)),
      };
      return { meta, content };
    });
}

/** Posts visible in this environment, newest first. */
export function getAllPosts(): PostMeta[] {
  return readFiles()
    .map((f) => f.meta)
    .filter((p) => SHOW_DRAFTS || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Published (non-draft) posts only — used for the sitemap and navigation. */
export function getPublishedPosts(): PostMeta[] {
  return readFiles()
    .map((f) => f.meta)
    .filter((p) => !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | null {
  const file = readFiles().find((f) => f.meta.slug === slug);
  if (!file || (file.meta.draft && !SHOW_DRAFTS)) return null;

  const headings: { id: string; text: string }[] = [];
  const md = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const text = this.parser.parseInline(tokens);
        const plain = toPlainText(text);
        const id = slugify(plain);
        if (depth === 2) headings.push({ id, text: plain });
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href) && !href.includes("synapsedigital.dev");
        const t = title ? ` title="${title}"` : "";
        return external
          ? `<a href="${href}"${t} target="_blank" rel="noopener noreferrer">${text}</a>`
          : `<a href="${href}"${t}>${text}</a>`;
      },
    },
  });
  const html = md.parse(file.content, { async: false }) as string;
  return { ...file.meta, html, headings };
}

export function getRelatedPosts(post: PostMeta, limit = 3): PostMeta[] {
  return getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      p,
      score: (p.category === post.category ? 2 : 0) + p.tags.filter((t) => post.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score || b.p.date.localeCompare(a.p.date))
    .slice(0, limit)
    .map((x) => x.p);
}
