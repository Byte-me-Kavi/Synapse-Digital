import JsonLd from "@/components/seo/JsonLd";
import { graph, pageMetadata, breadcrumbSchema } from "@/lib/seo";
import PrivacyClient from "./PrivacyClient";

export const metadata = pageMetadata("privacy");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
        breadcrumbSchema("privacy")
        )}
      />
      <PrivacyClient />
    </>
  );
}
