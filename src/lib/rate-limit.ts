import { headers } from 'next/headers';

// Basic in-memory per-IP limiter: no extra service needed. Known
// limitations, both fine for a single-instance deployment:
//   - Resets on server restart (the Map is just in process memory).
//   - Doesn't share state across multiple server instances/regions.
// Upgrade to something like Upstash Redis if this ever needs to be
// bulletproof (e.g. multi-instance serverless).
export function createIpRateLimiter({
  windowMs,
  maxRequests,
}: {
  windowMs: number;
  maxRequests: number;
}): () => Promise<boolean> {
  const submissionTimestamps = new Map<string, number[]>();

  return async function isRateLimited(): Promise<boolean> {
    const headersList = await headers();
    const identifier =
      headersList.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      headersList.get('x-real-ip') ||
      'unknown';

    const now = Date.now();
    const recent = (submissionTimestamps.get(identifier) ?? []).filter(
      (timestamp) => now - timestamp < windowMs
    );

    if (recent.length >= maxRequests) {
      submissionTimestamps.set(identifier, recent);
      return true;
    }

    recent.push(now);
    submissionTimestamps.set(identifier, recent);
    return false;
  };
}
