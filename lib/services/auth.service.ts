import bcrypt from 'bcryptjs';
import { signAccessToken } from '@/lib/auth/jwt';
import { AppError } from '@/lib/api-response';
import { assertHoneypotEmpty } from '@/lib/validation/honeypot';
import { prisma } from '@/lib/prisma';
import type {
  ChangePasswordInput,
  LoginInput,
  RegisterInput,
} from '@/lib/validation/schemas';

function sanitizeUser(user: { id: string; email: string; name: string | null }) {
  return { id: user.id, email: user.email, name: user.name };
}

export async function registerUser(dto: RegisterInput) {
  assertHoneypotEmpty(dto.website);

  const existing = await prisma.user.findUnique({
    where: { email: dto.email.toLowerCase() },
  });
  if (existing) {
    throw new AppError('Email already registered', 409);
  }

  const password = await bcrypt.hash(dto.password, 10);
  const user = await prisma.user.create({
    data: {
      email: dto.email.toLowerCase(),
      password,
      name: dto.name ?? null,
    },
    select: { id: true, email: true, name: true },
  });

  const accessToken = await signAccessToken(user);
  return { accessToken, user: sanitizeUser(user) };
}

export async function loginUser(dto: LoginInput) {
  assertHoneypotEmpty(dto.website);

  const user = await prisma.user.findUnique({
    where: { email: dto.email.toLowerCase() },
  });
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const valid = await bcrypt.compare(dto.password, user.password);
  if (!valid) {
    throw new AppError('Invalid email or password', 401);
  }

  const accessToken = await signAccessToken(user);
  return {
    accessToken,
    user: sanitizeUser({
      id: user.id,
      email: user.email,
      name: user.name,
    }),
  };
}

export async function getMe(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, name: true },
  });
  if (!user) {
    throw new AppError('Unauthorized', 401);
  }
  return sanitizeUser(user);
}

export async function changePassword(userId: string, dto: ChangePasswordInput) {
  assertHoneypotEmpty(dto.website);

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new AppError('Unauthorized', 401);
  }

  const valid = await bcrypt.compare(dto.currentPassword, user.password);
  if (!valid) {
    throw new AppError('Current password is incorrect', 401);
  }

  if (dto.currentPassword === dto.newPassword) {
    throw new AppError(
      'New password must be different from current password',
      400,
    );
  }

  const password = await bcrypt.hash(dto.newPassword, 10);
  await prisma.user.update({
    where: { id: userId },
    data: { password },
  });

  return { message: 'Password updated successfully' };
}
