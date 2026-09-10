import type { Metadata } from "next";
import { ClientPageHeader } from "@/components/site/client-page-header";
import { ContactPageClient } from "@/components/site/contact-page-client";
import { getAgency } from "@/lib/repo";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contactez AHMED-RED-CARS : réservation, informations, livraison. Téléphone, WhatsApp, email et adresse au Maroc.",
  path: "/contact",
});

// ISR : revalide la page toutes les 60s pour refléter les changements
// d'adresse / coordonnées faits dans l'app de gestion, sans rebuild.
export const revalidate = 60;

export default async function ContactPage() {
  const agency = await getAgency();
  return (
    <>
      <ClientPageHeader page="contact" />
      <ContactPageClient agency={agency} />
    </>
  );
}
