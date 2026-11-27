import JsonLd from "@/components/seo/JsonLd";
import { graph, pageMetadata, breadcrumbSchema } from "@/lib/seo";
import TermsClient from "./TermsClient";

export const metadata = pageMetadata("terms");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
        breadcrumbSchema("terms")
        )}
      />
      <TermsClient />
    </>
  );
}
