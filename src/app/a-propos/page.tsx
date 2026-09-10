import type { Metadata } from "next";
import { AboutClient } from "@/components/site/about-client";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "À propos de notre agence",
  description:
    "AHMED-RED-CARS, agence de location de voitures au Maroc. Une flotte récente, un service premium et des tarifs transparents à Casablanca, Rabat et au-delà.",
  path: "/a-propos",
});

export default function AboutPage() {
  return <AboutClient />;
}
