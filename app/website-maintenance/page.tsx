import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, graph, pageMetadata, serviceSchema } from "@/lib/seo";
import MaintenanceClient from "./MaintenanceClient";

export const metadata = pageMetadata("maintenance");

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema("maintenance"),
          serviceSchema("maintenance", "Website maintenance", [
          "Monthly website maintenance",
          "Security updates",
          "Website backups",
          "Performance optimization",
          "Bug fixing",
          "Website monitoring",
          ])
        )}
      />
      <MaintenanceClient />
    </>
  );
}
