import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, graph, pageMetadata, serviceSchema } from "@/lib/seo";
import SeoClient from "./SeoClient";

export const metadata = pageMetadata("seo");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema("seo"),
          serviceSchema("seo", "Search engine optimization", [
          "Keyword research",
          "On-page SEO",
          "Technical SEO",
          "Local SEO",
          "Website SEO audits",
          "SEO content strategy",
          "Monthly SEO services",
          ])
        )}
      />
      <SeoClient />
    </>
  );
}
