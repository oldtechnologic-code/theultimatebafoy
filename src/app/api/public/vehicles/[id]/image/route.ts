import { NextResponse } from "next/server";
import { getVehicleImage } from "@/lib/repo";

/**
 * GET /api/public/vehicles/[id]/image
 * Sert la photo du véhicule stockée en base64 dans "Vehicle"."imageUrl"
 * (même base Supabase que l'application de gestion) sous forme binaire.
 * Lecture seule. Cache CDN 60 s + stale-while-revalidate : une photo changée
 * côté gestion apparaît en ≤ 60 s.
 */
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!id || id.length > 64) return new NextResponse(null, { status: 400 });

  const img = await getVehicleImage(id);
  if (!img) return new NextResponse(null, { status: 404 });
  if ("redirect" in img) return NextResponse.redirect(img.redirect, 302);

  const etag = `"${img.updatedAt ? img.updatedAt.getTime().toString(36) : "0"}-${img.buffer.length.toString(36)}"`;
  if (_req.headers.get("if-none-match") === etag) {
    return new NextResponse(null, { status: 304, headers: { ETag: etag } });
  }
  return new NextResponse(new Uint8Array(img.buffer), {
    status: 200,
    headers: {
      "Content-Type": img.contentType,
      "Content-Length": String(img.buffer.length),
      ETag: etag,
      "Cache-Control": "public, max-age=60, s-maxage=60, stale-while-revalidate=300",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
