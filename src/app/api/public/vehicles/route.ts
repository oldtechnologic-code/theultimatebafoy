import { NextResponse } from "next/server";
import { getVehicles } from "@/lib/repo";

/** GET /api/public/vehicles — flotte publique (lecture seule, même base). Aucune plaque exposée. */
export const revalidate = 60;

export async function GET() {
  const vehicles = await getVehicles({ includeUnavailable: true });
  const safe = vehicles.map(({ plate: _plate, ...v }) => v);
  return NextResponse.json(safe, {
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
  });
}
