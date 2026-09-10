// ============================================================
// Token de signature — stateless, HMAC-SHA256.
// Aucune colonne ni migration : le token encode la référence de
// réservation + un HMAC signé avec SIGNATURE_SECRET.
// Format :  <reference>.<hmac>
// URL      : /signature/<token>
//
// Quand SIGNATURE_SECRET est absent (local/démo), le token est
// "best-effort" (HMAC dérivé d'un secret de repli) — à configurer
// en production.
// ============================================================

import { createHmac, timingSafeEqual } from "crypto";

const FALLBACK_SECRET = "ahmed-red-cars-dev-secret-change-me";

function secret(): string {
  return process.env.SIGNATURE_SECRET || FALLBACK_SECRET;
}

/** HMAC hex d'un message donné. */
function hmac(message: string): string {
  return createHmac("sha256", secret()).update(message).digest("hex");
}

/** Génère le token signé pour une référence de réservation. */
export function makeSignatureToken(reference: string): string {
  return `${reference}.${hmac(reference)}`;
}

/** Vérifie un token et retourne la référence si valide, sinon null. */
export function verifySignatureToken(token: string): string | null {
  const dot = token.lastIndexOf(".");
  if (dot <= 0) return null;
  const reference = token.slice(0, dot);
  const provided = token.slice(dot + 1);
  const expected = hmac(reference);
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return null;
  if (!timingSafeEqual(a, b)) return null;
  return reference;
}

/** Construit l'URL publique de signature pour un client. */
export function signatureUrl(reference: string): string {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://ahmed-red-cars.ma";
  const token = makeSignatureToken(reference);
  return `${base}/signature/${token}`;
}
