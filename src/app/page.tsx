import { getVehicles } from "@/lib/repo";
import { Hero, StatsBar, AdvantagesSection, ServicesSection, ProcessSection, TestimonialsSection, FaqSection, FinalCta, ContactSection, FleetPreview } from "@/components/site/sections";

// Revalider toutes les 60s pour rester cohérent avec la base (les nouveaux
// véhicules / prix apparaissent sans redéploiement). En production le site
// lit la vraie base Supabase ; en préview hors-ligne il utilise le seed.
export const revalidate = 60;

export default async function HomePage() {
  const vehicles = await getVehicles({ includeUnavailable: true });

  return (
    <>
      <Hero vehicles={vehicles} />
      <StatsBar />
      <FleetPreview vehicles={vehicles} />
      <AdvantagesSection />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
      <FinalCta />
    </>
  );
}
