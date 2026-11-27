import JsonLd from "@/components/seo/JsonLd";
import { graph, pageMetadata, websiteSchema } from "@/lib/seo";
import HomeClient from "./HomeClient";

export const metadata = pageMetadata("home");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
        websiteSchema()
        )}
      />
      <HomeClient />
    </>
  );
}
