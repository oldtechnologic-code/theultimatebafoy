/**
 * Rate limiting simple en mémoire (par IP). Suffisant pour une protection de base
 * des routes publiques. En production serverless, utilisez un store distribué
 * (Upstash Redis / Vercel KV) pour un comptage fiable.
 */

const g = globalThis as unknown as { __rateLimit?: Map<string, number[]> };

if (!g.__rateLimit) g.__rateLimit = new Map();

const WINDOW_MS = 60_000; // 1 minute

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  retryAfterMs?: number;
}

export function rateLimit(
  key: string,
  max: number,
  windowMs: number = WINDOW_MS
): RateLimitResult {
  const map = g.__rateLimit!;
  const now = Date.now();
  const arr = (map.get(key) || []).filter((t) => now - t < windowMs);
  if (arr.length >= max) {
    const retryAfterMs = windowMs - (now - arr[0]);
    map.set(key, arr);
    return { ok: false, remaining: 0, retryAfterMs };
  }
  arr.push(now);
  map.set(key, arr);
  return { ok: true, remaining: max - arr.length };
}

export function getClientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}
