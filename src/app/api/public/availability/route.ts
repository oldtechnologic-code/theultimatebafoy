import { NextResponse } from "next/server";
import { z } from "zod";
import { getVehicleById, checkAvailability, computePricing } from "@/lib/repo";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

const schema = z.object({
  vehicleId: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const parsed = schema.safeParse({
    vehicleId: searchParams.get("vehicleId"),
    startDate: searchParams.get("startDate"),
    endDate: searchParams.get("endDate"),
  });
  if (!parsed.success) {
    return NextResponse.json({ error: "Paramètres invalides" }, { status: 400 });
  }

  // Rate limit : 60 requêtes / minute / IP
  const rl = rateLimit(`availability:${getClientIp(req)}`, 60);
  if (!rl.ok) {
    return NextResponse.json({ error: "Trop de requêtes" }, { status: 429 });
  }

  const { vehicleId, startDate, endDate } = parsed.data;
  const vehicle = await getVehicleById(vehicleId);
  if (!vehicle) {
    return NextResponse.json({ error: "Véhicule introuvable" }, { status: 404 });
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (end.getTime() <= start.getTime()) {
    return NextResponse.json({ error: "La date de retour doit être après le départ" }, { status: 400 });
  }

  const options = (searchParams.get("options") || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const available = await checkAvailability(vehicle.id, start, end);
  const pricing = computePricing(vehicle.category, start, end, options);

  return NextResponse.json({
    available,
    vehicle: {
      id: vehicle.id,
      brand: vehicle.brand,
      model: vehicle.model,
      category: vehicle.category,
    },
    pricing,
  });
}
