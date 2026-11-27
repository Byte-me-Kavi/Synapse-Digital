import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, graph, pageMetadata, serviceSchema } from "@/lib/seo";
import MarketingClient from "./MarketingClient";

export const metadata = pageMetadata("marketing");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema("marketing"),
          serviceSchema("marketing", "Digital marketing", [
          "Social media management",
          "Facebook advertising",
          "Instagram advertising",
          "Content marketing",
          "Marketing strategy",
          "Campaign management",
          ])
        )}
      />
      <MarketingClient />
    </>
  );
}
