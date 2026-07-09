import { put } from '@vercel/blob';
import { randomUUID } from 'crypto';
import { config } from '@/lib/config';
import { AppError } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

export async function uploadProfileImage(
  userId: string,
  file: File,
): Promise<{ url: string }> {
  if (!file) {
    throw new AppError('File is required', 400);
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new AppError('Only JPEG, PNG, and WebP images are allowed', 400);
  }

  const maxSizeBytes = config.uploadMaxSizeMb * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    throw new AppError('File exceeds maximum size of 2 MB', 400);
  }

  const ext = MIME_TO_EXT[file.type] ?? '.jpg';
  const storageName = `${randomUUID()}${ext}`;
  const pathname = `profiles/${userId}/${storageName}`;

  const blob = await put(pathname, file, {
    access: 'public',
    contentType: file.type,
    token: process.env.BLOB_READ_WRITE_TOKEN,
  });

  await prisma.uploadedFile.create({
    data: {
      userId,
      storageName,
      originalName: file.name,
      mimeType: file.type,
      sizeBytes: file.size,
      blobUrl: blob.url,
    },
  });

  return { url: blob.url };
}
