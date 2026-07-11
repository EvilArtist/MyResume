import { headers } from 'next/headers';
import { verifyAccessToken } from '@/lib/auth/jwt';
import { getAuthTokenFromCookies } from '@/lib/auth/session';
import { prisma } from '@/lib/prisma';

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
}

async function loadUserById(userId: string): Promise<AuthUser | null> {
  return prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, name: true },
  });
}

async function getUserFromAccessToken(
  token: string,
): Promise<AuthUser | null> {
  const payload = await verifyAccessToken(token);
  if (!payload) {
    return null;
  }

  return loadUserById(payload.sub);
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const token = await getAuthTokenFromCookies();
  if (!token) {
    return null;
  }

  return getUserFromAccessToken(token);
}

export async function requireCurrentUser(): Promise<AuthUser> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('UNAUTHORIZED');
  }
  return user;
}

export async function getCurrentUserFromToken(
  token: string,
): Promise<AuthUser | null> {
  return getUserFromAccessToken(token);
}

function getBearerToken(authHeader: string | null): string | null {
  const match = authHeader?.match(/^Bearer\s+(.+)$/i);
  return match?.[1] ?? null;
}

export async function getCurrentUserForCvApi(): Promise<AuthUser | null> {
  const cookieToken = await getAuthTokenFromCookies();
  if (cookieToken) {
    const user = await getUserFromAccessToken(cookieToken);
    if (user) {
      return user;
    }
  }

  const headerList = await headers();
  const bearerToken = getBearerToken(headerList.get('authorization'));
  if (!bearerToken) {
    return null;
  }

  const payload = await verifyAccessToken(bearerToken);
  if (!payload || payload.tokenType !== 'agent') {
    return null;
  }

  return loadUserById(payload.sub);
}

export async function requireCurrentUserForCvApi(): Promise<AuthUser> {
  const user = await getCurrentUserForCvApi();
  if (!user) {
    throw new Error('UNAUTHORIZED');
  }
  return user;
}
