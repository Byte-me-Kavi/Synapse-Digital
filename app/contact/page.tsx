import JsonLd from "@/components/seo/JsonLd";
import { graph, pageMetadata, breadcrumbSchema } from "@/lib/seo";
import ContactClient from "./ContactClient";

export const metadata = pageMetadata("contact");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
        breadcrumbSchema("contact")
        )}
      />
      <ContactClient />
    </>
  );
}
