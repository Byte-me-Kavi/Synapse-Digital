import JsonLd from "@/components/seo/JsonLd";
import { graph, pageMetadata, breadcrumbSchema, serviceSchema } from "@/lib/seo";
import AIClient from "./AIClient";

export const metadata = pageMetadata("ai");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
        breadcrumbSchema("ai"),
        serviceSchema("ai", "AI automation", ["AI website chatbot development", "AI workflow automation"])
        )}
      />
      <AIClient />
    </>
  );
}
