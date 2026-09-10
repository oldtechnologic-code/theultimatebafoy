import type { Metadata } from "next";
import { PrivacyClient } from "@/components/site/legal-page-client";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité d'AHMED-RED-CARS : collecte et protection des données personnelles de nos clients.",
  path: "/confidentialite",
});

export default function PrivacyPage() {
  return <PrivacyClient />;
}
