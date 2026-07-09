import { NextRequest } from 'next/server';
import {
  handleRouteError,
  jsonResponse,
} from '@/lib/api-response';
import { requireCurrentUser } from '@/lib/auth/get-current-user';
import {
  createProfile,
  listProfiles,
} from '@/lib/services/profiles.service';
import { createProfileSchema } from '@/lib/validation/schemas';

export async function GET() {
  try {
    const user = await requireCurrentUser();
    const profiles = await listProfiles(user.id);
    return jsonResponse(profiles);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireCurrentUser();
    const body = createProfileSchema.parse(await request.json());
    const profile = await createProfile(user.id, body);
    return jsonResponse(profile, 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
