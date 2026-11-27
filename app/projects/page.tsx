import JsonLd from "@/components/seo/JsonLd";
import { graph, pageMetadata, breadcrumbSchema } from "@/lib/seo";
import ProjectsClient from "./ProjectsClient";

export const metadata = pageMetadata("projects");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
        breadcrumbSchema("projects")
        )}
      />
      <ProjectsClient />
    </>
  );
}
