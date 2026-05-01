import { ExploreResponse } from "./claude";

const cache = new Map<string, { data: ExploreResponse; timestamp: number }>();
const CACHE_TTL = 1000 * 60 * 60 * 24; // 24 hours

export function getCached(key: string): ExploreResponse | null {
  const entry = cache.get(key.toLowerCase().trim());
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

export function setCached(key: string, data: ExploreResponse): void {
  cache.set(key.toLowerCase().trim(), { data, timestamp: Date.now() });
}

// Simple in-memory rate limiter: 5 requests per minute per IP
const rateLimitMap = new Map<string, { count: number; reset: number }>();

export function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.reset) {
    rateLimitMap.set(ip, { count: 1, reset: now + 60_000 });
    return { allowed: true, remaining: 4 };
  }

  if (entry.count >= 5) {
    return { allowed: false, remaining: 0 };
  }

  entry.count++;
  return { allowed: true, remaining: 5 - entry.count };
}
