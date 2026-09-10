import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-hero px-4">
      <div className="text-center">
        <p className="font-display text-7xl font-extrabold text-gold">404</p>
        <h1 className="mt-3 font-display text-2xl font-bold text-white">Page introuvable</h1>
        <p className="mt-2 text-white/70">La page que vous cherchez n'existe pas ou a été déplacée.</p>
        <Link href="/" className="mt-8 inline-block">
          <Button variant="white">Retour à l'accueil</Button>
        </Link>
      </div>
    </section>
  );
}
