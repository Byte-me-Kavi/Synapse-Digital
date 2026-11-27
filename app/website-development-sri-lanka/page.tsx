import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, graph, pageMetadata, serviceSchema } from "@/lib/seo";
import WebDevClient from "./WebDevClient";

export const metadata = pageMetadata("web");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema("web"),
          serviceSchema("web", "Website development", [
          "Business website development",
          "E-commerce website development",
          "Custom web application development",
          "Next.js development",
          "Responsive website development",
          "Website redesign",
          ])
        )}
      />
      <WebDevClient />
    </>
  );
}
