import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { config, parseJwtExpiresInSeconds } from '@/lib/config';

export const AUTH_COOKIE_NAME = 'cv_token';

export function setAuthCookie(response: NextResponse, token: string) {
  const maxAge = parseJwtExpiresInSeconds(config.jwtExpiresIn);

  response.cookies.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge,
  });
}

export function clearAuthCookie(response: NextResponse) {
  response.cookies.set(AUTH_COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}

export async function getAuthTokenFromCookies(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIE_NAME)?.value ?? null;
}
