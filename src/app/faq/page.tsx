import type { Metadata } from "next";
import { FaqPageClient } from "@/components/site/faq-page-client";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "FAQ — Questions fréquentes",
  description:
    "Réponses aux questions fréquentes sur la location de voiture chez AHMED-RED-CARS : documents, âge minimum, TVA, annulation, kilométrage, livraison.",
  path: "/faq",
});

export default function FaqPage() {
  return <FaqPageClient />;
}
