import type { Metadata } from "next";
import { getVehicles, getCategories } from "@/lib/repo";
import { FleetExplorer } from "@/components/site/fleet-explorer";
import { ClientPageHeader } from "@/components/site/client-page-header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nos véhicules à louer",
  description:
    "Découvrez la flotte AHMED-RED-CARS : citadines, berlines, SUV, utilitaires et véhicules premium. Filtrez par catégorie, carburant, transmission et prix.",
  path: "/vehicules",
});

// Revalidation 60s : la flotte reflète la base en continu (nouveaux véhicules,
// changement de catégorie/prix) sans redéploiement.
export const revalidate = 60;

export default async function FleetPage() {
  const [vehicles, categories] = await Promise.all([
    getVehicles({ includeUnavailable: true }),
    getCategories(),
  ]);

  return (
    <>
      <ClientPageHeader page="fleet" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <FleetExplorer vehicles={vehicles} categories={categories} />
      </div>
    </>
  );
}
