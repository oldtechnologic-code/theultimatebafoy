import type { Metadata } from "next";
import { ServicesPageClient } from "@/components/site/services-page-client";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nos services de location",
  description:
    "Découvrez les services AHMED-RED-CARS : location à la journée ou longue durée, livraison aéroport, options (siège bébé, GPS), assistance et support.",
  path: "/services",
});

export default function ServicesPage() {
  return <ServicesPageClient />;
}
