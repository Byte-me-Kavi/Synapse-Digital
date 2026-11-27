import JsonLd from "@/components/seo/JsonLd";
import { graph, pageMetadata, breadcrumbSchema } from "@/lib/seo";
import AboutClient from "./AboutClient";

export const metadata = pageMetadata("about");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
        breadcrumbSchema("about")
        )}
      />
      <AboutClient />
    </>
  );
}
