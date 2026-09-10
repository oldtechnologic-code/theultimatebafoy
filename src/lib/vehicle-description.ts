/**
 * Génère une description de véhicule à partir de ses données réelles.
 * Utilisée quand la base ne fournit pas de champ `description`.
 * (Le contenu dérive des attributs réels : marque, modèle, année, carburant, boîte, places.)
 */

const FUEL: Record<string, string> = {
  essence: "essence",
  diesel: "diesel",
  hybride: "hybride",
  électrique: "électrique",
  electric: "électrique",
};
const TRANS: Record<string, string> = {
  manuelle: "manuelle",
  automatique: "automatique",
};

export function buildVehicleDescription(v: {
  brand: string;
  model: string;
  year: number;
  categoryName: string;
  fuelType: string;
  transmission: string;
  seats: number;
  mileage: number;
}): string {
  const fuel = FUEL[v.fuelType] || v.fuelType;
  const trans = TRANS[v.transmission] || v.transmission;
  return [
    `Louez la ${v.brand} ${v.model} (${v.year}), un véhicule ${resultCategory(v.categoryName)} idéal pour vos trajets au Maroc.`,
    `Proposée en motorisation ${fuel} avec boîte ${trans}, elle offre ${v.seats} places pour un confort optimal.`,
    `Entretien régulier, kilométrage contrôlé (${v.mileage.toLocaleString("fr-FR")} km) et prête pour la route.`,
    `Réservez-la en ligne chez AHMED-RED-CARS avec un tarif transparent, TVA 20% incluse.`,
  ].join(" ");
}

function resultCategory(cat: string): string {
  const map: Record<string, string> = {
    Économique: "économique et fiable",
    Citadine: "agile et pratique en ville",
    Berline: "spacieux et élégant",
    SUV: "robuste et polyvalent",
    Premium: "premium alliant confort et prestige",
    Utilitaire: "utilitaire polyvalent",
  };
  return map[cat] || cat.toLowerCase();
}
