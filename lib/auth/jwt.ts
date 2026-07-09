import { SignJWT, jwtVerify } from 'jose';
import { config, parseJwtExpiresInSeconds } from '@/lib/config';

export interface JwtPayload {
  sub: string;
  email: string;
}

function getSecretKey() {
  return new TextEncoder().encode(config.jwtSecret);
}

export async function signAccessToken(user: {
  id: string;
  email: string;
}): Promise<string> {
  const expiresIn = parseJwtExpiresInSeconds(config.jwtExpiresIn);

  return new SignJWT({ email: user.email })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${expiresIn}s`)
    .sign(getSecretKey());
}

export async function verifyAccessToken(
  token: string,
): Promise<JwtPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      algorithms: ['HS256'],
    });

    if (!payload.sub || typeof payload.email !== 'string') {
      return null;
    }

    return {
      sub: payload.sub,
      email: payload.email,
    };
  } catch {
    return null;
  }
}
