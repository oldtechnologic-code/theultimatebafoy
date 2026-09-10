import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

/**
 * POST /api/revalidate?secret=...
 * Invalidation immédiate du cache ISR (appelée par l'application de gestion
 * après création/modification/suppression d'un véhicule ou d'une catégorie).
 * Sans cet appel, les pages se rafraîchissent de toute façon toutes les 60 s.
 */
export async function POST(req: Request) {
  const url = new URL(req.url);
  const secret = url.searchParams.get("secret") || req.headers.get("x-revalidate-secret");
  const expected = process.env.REVALIDATE_SECRET;
  if (!expected || secret !== expected) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const paths = ["/", "/vehicules", "/contact", "/sitemap.xml"];
  for (const p of paths) revalidatePath(p);
  revalidatePath("/vehicules/[slug]", "page");
  revalidatePath("/reservation/[slug]", "page");
  return NextResponse.json({ ok: true, revalidated: paths, at: new Date().toISOString() });
}
