import { NextResponse } from "next/server";
import { getCategories } from "@/lib/repo";

/** GET /api/public/categories — catégories & tarifs (lecture seule, même base). */
export const revalidate = 60;

export async function GET() {
  const categories = await getCategories();
  return NextResponse.json(categories, {
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
  });
}
