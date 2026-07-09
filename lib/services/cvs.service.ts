import { randomBytes } from 'crypto';
import { Prisma } from '@prisma/client';
import { config } from '@/lib/config';
import { AppError } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';
import type { CreateCvInput, UpdateCvInput } from '@/lib/validation/schemas';

function generateShareToken(): string {
  return randomBytes(32).toString('base64url');
}

function buildShareUrl(token: string): string {
  return `${config.appUrl}/share/${token}`;
}

export async function listCvs(userId: string) {
  return prisma.cv.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      name: true,
      profileId: true,
      shareToken: true,
      sharedAt: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}

export async function getCv(userId: string, id: string) {
  const cv = await prisma.cv.findFirst({
    where: { id, userId },
  });
  if (!cv) {
    throw new AppError('CV not found', 404);
  }
  return cv;
}

export async function createCv(userId: string, dto: CreateCvInput) {
  const count = await prisma.cv.count({ where: { userId } });
  if (count >= config.maxCvsPerUser) {
    throw new AppError(
      'CV limit reached (3 max). Delete one to create a new CV.',
      403,
    );
  }

  if (dto.profileId) {
    const profile = await prisma.profile.findFirst({
      where: { id: dto.profileId, userId },
    });
    if (!profile) {
      throw new AppError('Profile not found', 404);
    }
  }

  return prisma.cv.create({
    data: {
      userId,
      name: dto.name,
      profileId: dto.profileId ?? null,
      cvData: dto.cvData as unknown as Prisma.InputJsonValue,
      themeConfig: dto.themeConfig as unknown as Prisma.InputJsonValue,
    },
  });
}

export async function updateCv(userId: string, id: string, dto: UpdateCvInput) {
  await getCv(userId, id);

  return prisma.cv.update({
    where: { id },
    data: {
      ...(dto.name !== undefined ? { name: dto.name } : {}),
      ...(dto.cvData !== undefined
        ? { cvData: dto.cvData as unknown as Prisma.InputJsonValue }
        : {}),
      ...(dto.themeConfig !== undefined
        ? { themeConfig: dto.themeConfig as unknown as Prisma.InputJsonValue }
        : {}),
    },
  });
}

export async function deleteCv(userId: string, id: string) {
  await getCv(userId, id);
  await prisma.cv.delete({ where: { id } });
  return { message: 'CV deleted' };
}

export async function enableShare(userId: string, id: string) {
  const cv = await getCv(userId, id);

  if (cv.shareToken) {
    return {
      shareToken: cv.shareToken,
      shareUrl: buildShareUrl(cv.shareToken),
    };
  }

  const shareToken = generateShareToken();
  const updated = await prisma.cv.update({
    where: { id },
    data: { shareToken, sharedAt: new Date() },
  });

  return {
    shareToken: updated.shareToken,
    shareUrl: buildShareUrl(updated.shareToken!),
  };
}

export async function disableShare(userId: string, id: string) {
  await getCv(userId, id);
  await prisma.cv.update({
    where: { id },
    data: { shareToken: null, sharedAt: null },
  });
  return { message: 'Sharing disabled' };
}

export async function regenerateShare(userId: string, id: string) {
  await getCv(userId, id);
  const shareToken = generateShareToken();
  const updated = await prisma.cv.update({
    where: { id },
    data: { shareToken, sharedAt: new Date() },
  });

  return {
    shareToken: updated.shareToken,
    shareUrl: buildShareUrl(updated.shareToken!),
  };
}
