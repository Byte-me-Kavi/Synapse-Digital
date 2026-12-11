import JsonLd from "@/components/seo/JsonLd";
import { LEADERS } from "@/lib/leaders";
import { ORG_ID, absoluteUrl, breadcrumbSchema, graph, pageMetadata, personId } from "@/lib/seo";
import AboutClient from "./AboutClient";

export const metadata = pageMetadata("about");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema("about"),
          // The people behind the company, linked to their public profiles
          ...LEADERS.map((l) => ({
            "@type": "Person",
            "@id": personId(l.name),
            name: l.name,
            jobTitle: l.role,
            image: absoluteUrl(l.photo),
            worksFor: { "@id": ORG_ID },
            sameAs: [l.linkedin, ...(l.website ? [l.website] : [])],
          }))
        )}
      />
      <AboutClient />
    </>
  );
}
