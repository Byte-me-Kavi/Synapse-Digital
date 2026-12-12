import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import CaseStudyView from "@/components/projects/CaseStudyView";
import { CASE_STUDIES, getProject } from "@/lib/projects";
import { breadcrumbTrail, buildMetadata, graph, ORG_ID, absoluteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return CASE_STUDIES.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return buildMetadata({
    title: `${p.name} Website${p.managedFacebook ? " & Social Media Management" : ""} Case Study`,
    description: p.summary,
    path: `/projects/${p.slug}`,
    image: p.screenshots.desktop,
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.caseStudy) notFound();
  const path = `/projects/${p.slug}`;
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbTrail([
            { name: "Projects", path: "/projects" },
            { name: p.name, path },
          ]),
          {
            "@type": "CreativeWork",
            "@id": `${absoluteUrl(path)}#work`,
            name: `${p.name} website${p.managedFacebook ? " and social media management" : ""}`,
            description: p.summary,
            url: absoluteUrl(path),
            image: absoluteUrl(p.screenshots.desktop),
            creator: { "@id": ORG_ID },
            about: { "@type": "Organization", name: p.client, url: p.url, sameAs: p.managedFacebook },
            keywords: p.tech.join(", "),
          }
        )}
      />
      <CaseStudyView slug={p.slug} />
    </>
  );
}
