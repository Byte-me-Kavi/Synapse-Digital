import JsonLd from "@/components/seo/JsonLd";
import { graph, pageMetadata, breadcrumbSchema } from "@/lib/seo";
import RefundClient from "./RefundClient";

export const metadata = pageMetadata("refund");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
        breadcrumbSchema("refund")
        )}
      />
      <RefundClient />
    </>
  );
}
