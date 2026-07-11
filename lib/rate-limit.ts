const buckets = new Map<string, { count: number; resetAt: number }>();

interface RateLimitOptions {
  limit: number;
  windowMs: number;
}

export function checkRateLimit(
  key: string,
  options: RateLimitOptions,
): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    buckets.set(key, {
      count: 1,
      resetAt: now + options.windowMs,
    });
    return { allowed: true };
  }

  if (existing.count >= options.limit) {
    return {
      allowed: false,
      retryAfter: Math.ceil((existing.resetAt - now) / 1000),
    };
  }

  existing.count += 1;
  buckets.set(key, existing);
  return { allowed: true };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() ?? 'unknown';
  }

  return request.headers.get('x-real-ip') ?? 'unknown';
}

export const rateLimits = {
  global: { limit: 60, windowMs: 60_000 },
  register: { limit: 5, windowMs: 60_000 },
  login: { limit: 10, windowMs: 60_000 },
  changePassword: { limit: 3, windowMs: 60_000 },
  agentToken: { limit: 5, windowMs: 60_000 },
  publicCv: { limit: 30, windowMs: 60_000 },
} as const;

export function enforceRateLimit(
  request: Request,
  routeKey: string,
  options: RateLimitOptions,
) {
  const ip = getClientIp(request);
  const result = checkRateLimit(`${routeKey}:${ip}`, options);

  if (!result.allowed) {
    throw new AppRateLimitError(result.retryAfter ?? 60);
  }
}

export class AppRateLimitError extends Error {
  constructor(public readonly retryAfter: number) {
    super('RATE_LIMIT');
    this.name = 'AppRateLimitError';
  }
}
