import JsonLd from "@/components/seo/JsonLd";
import { graph, pageMetadata, breadcrumbSchema, serviceSchema } from "@/lib/seo";
import ServicesClient from "./ServicesClient";

export const metadata = pageMetadata("services");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
        breadcrumbSchema("services"),
        serviceSchema("services", "Website development", [
          "Landing page development",
          "Business website development",
          "E-commerce website development",
          "Portfolio website development",
          "SEO optimization",
          "Website maintenance & updates",
          "Website redesign",
        ])
        )}
      />
      <ServicesClient />
    </>
  );
}
