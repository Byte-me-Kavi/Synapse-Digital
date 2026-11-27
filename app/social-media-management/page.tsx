import JsonLd from "@/components/seo/JsonLd";
import { graph, pageMetadata, breadcrumbSchema, serviceSchema } from "@/lib/seo";
import SocialClient from "./SocialClient";

export const metadata = pageMetadata("social");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
        breadcrumbSchema("social"),
        serviceSchema("social", "Social media marketing", [
          "Content creation",
          "Paid social advertising",
          "Design & branding",
          "Social media reporting",
        ])
        )}
      />
      <SocialClient />
    </>
  );
}
