import JsonLd from "@/components/seo/JsonLd";
import BlogIndex from "@/components/blog/BlogIndex";
import PageHero from "@/components/ui/PageHero";
import { getAllPosts, getPublishedPosts } from "@/lib/blog";
import { breadcrumbTrail, buildMetadata, graph } from "@/lib/seo";

export function generateMetadata() {
  const meta = buildMetadata({
    title: "Blog | Web Development, SEO & Digital Marketing Guides",
    description:
      "Practical guides on websites, SEO, digital marketing and AI for businesses in Sri Lanka and beyond, from the Synapse Digital team.",
    path: "/blog",
  });
  // Keep an empty blog out of the index until the first post is published
  return getPublishedPosts().length ? meta : { ...meta, robots: { index: false, follow: true } };
}

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <>
      <JsonLd data={graph(breadcrumbTrail([{ name: "Blog", path: "/blog" }]))} />
      <PageHero
        eyebrow="Blog"
        lead="Ideas to"
        accent="Grow Online"
        description="Practical guides on websites, SEO, digital marketing and AI, written for business owners."
        compact
      />
      <BlogIndex posts={posts} />
    </>
  );
}
