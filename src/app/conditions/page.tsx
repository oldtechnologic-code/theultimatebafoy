import type { Metadata } from "next";
import { ConditionsClient } from "@/components/site/legal-page-client";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Conditions générales de location",
  description:
    "Conditions générales de location de véhicules AHMED-RED-CARS : réservation, documents, caution, assurance, annulation.",
  path: "/conditions",
});

export default function ConditionsPage() {
  return <ConditionsClient />;
}
