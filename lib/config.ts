export const config = {
  jwtSecret: process.env.JWT_SECRET ?? 'change-me-in-production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  maxProfilesPerUser: parseInt(process.env.MAX_PROFILES_PER_USER ?? '3', 10),
  maxCvsPerUser: parseInt(process.env.MAX_CVS_PER_USER ?? '3', 10),
  uploadMaxSizeMb: parseInt(process.env.UPLOAD_MAX_SIZE_MB ?? '2', 10),
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
};

export function parseJwtExpiresInSeconds(value: string): number {
  const match = value.match(/^(\d+)([dhms])$/);
  if (!match) {
    return 7 * 24 * 60 * 60;
  }

  const amount = parseInt(match[1], 10);
  const unit = match[2];

  switch (unit) {
    case 'd':
      return amount * 24 * 60 * 60;
    case 'h':
      return amount * 60 * 60;
    case 'm':
      return amount * 60;
    case 's':
      return amount;
    default:
      return 7 * 24 * 60 * 60;
  }
}
