import { Prisma } from '@prisma/client';
import { config } from '@/lib/config';
import { AppError } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';
import type {
  CreateProfileInput,
  UpdateProfileInput,
} from '@/lib/validation/schemas';

export async function listProfiles(userId: string) {
  return prisma.profile.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      name: true,
      cvData: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}

export async function getProfile(userId: string, id: string) {
  const profile = await prisma.profile.findFirst({
    where: { id, userId },
  });
  if (!profile) {
    throw new AppError('Profile not found', 404);
  }
  return profile;
}

export async function createProfile(userId: string, dto: CreateProfileInput) {
  const count = await prisma.profile.count({ where: { userId } });
  if (count >= config.maxProfilesPerUser) {
    throw new AppError(
      'Profile limit reached (3 max). Delete one to create a new profile.',
      403,
    );
  }

  return prisma.profile.create({
    data: {
      userId,
      name: dto.name,
      cvData: dto.cvData as unknown as Prisma.InputJsonValue,
    },
  });
}

export async function updateProfile(
  userId: string,
  id: string,
  dto: UpdateProfileInput,
) {
  await getProfile(userId, id);

  return prisma.profile.update({
    where: { id },
    data: {
      ...(dto.name !== undefined ? { name: dto.name } : {}),
      ...(dto.cvData !== undefined
        ? { cvData: dto.cvData as unknown as Prisma.InputJsonValue }
        : {}),
    },
  });
}

export async function deleteProfile(userId: string, id: string) {
  await getProfile(userId, id);
  await prisma.profile.delete({ where: { id } });
  return { message: 'Profile deleted' };
}
