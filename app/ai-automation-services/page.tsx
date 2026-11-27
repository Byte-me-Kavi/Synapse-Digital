import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, graph, pageMetadata, serviceSchema } from "@/lib/seo";
import AIClient from "./AIClient";

export const metadata = pageMetadata("ai");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema("ai"),
          serviceSchema("ai", "AI automation", [
          "AI chatbot development",
          "AI workflow automation",
          "AI integrations",
          "Business process automation",
          "Custom AI solutions",
          ])
        )}
      />
      <AIClient />
    </>
  );
}
