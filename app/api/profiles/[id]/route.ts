import { NextRequest } from 'next/server';
import {
  handleRouteError,
  jsonResponse,
} from '@/lib/api-response';
import { requireCurrentUser } from '@/lib/auth/get-current-user';
import {
  deleteProfile,
  getProfile,
  updateProfile,
} from '@/lib/services/profiles.service';
import { updateProfileSchema } from '@/lib/validation/schemas';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const user = await requireCurrentUser();
    const { id } = await context.params;
    const profile = await getProfile(user.id, id);
    return jsonResponse(profile);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const user = await requireCurrentUser();
    const { id } = await context.params;
    const body = updateProfileSchema.parse(await request.json());
    const profile = await updateProfile(user.id, id, body);
    return jsonResponse(profile);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const user = await requireCurrentUser();
    const { id } = await context.params;
    const result = await deleteProfile(user.id, id);
    return jsonResponse(result);
  } catch (error) {
    return handleRouteError(error);
  }
}
