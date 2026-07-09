import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { AppRateLimitError } from '@/lib/rate-limit';
import { formatZodError } from '@/lib/validation/schemas';

export class AppError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function jsonResponse<T>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}

export function handleRouteError(error: unknown) {
  if (error instanceof AppError) {
    return NextResponse.json({ message: error.message }, { status: error.status });
  }

  if (error instanceof ZodError) {
    return NextResponse.json(
      { message: formatZodError(error) },
      { status: 400 },
    );
  }

  if (error instanceof AppRateLimitError) {
    return NextResponse.json(
      { message: 'Too many requests' },
      {
        status: 429,
        headers: { 'Retry-After': String(error.retryAfter) },
      },
    );
  }

  if (error instanceof Error) {
    if (error.message === 'HONEYPOT') {
      return NextResponse.json({ message: 'Invalid request' }, { status: 400 });
    }

    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
  }

  console.error(error);
  return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
}
