import { NextRequest } from 'next/server';
import {
  handleRouteError,
  jsonResponse,
} from '@/lib/api-response';
import { requireCurrentUserForCvApi } from '@/lib/auth/get-current-user';
import { deleteCv, getCv, updateCv } from '@/lib/services/cvs.service';
import { updateCvSchema } from '@/lib/validation/schemas';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const user = await requireCurrentUserForCvApi();
    const { id } = await context.params;
    const cv = await getCv(user.id, id);
    return jsonResponse(cv);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const user = await requireCurrentUserForCvApi();
    const { id } = await context.params;
    const body = updateCvSchema.parse(await request.json());
    const cv = await updateCv(user.id, id, body);
    return jsonResponse(cv);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const user = await requireCurrentUserForCvApi();
    const { id } = await context.params;
    const result = await deleteCv(user.id, id);
    return jsonResponse(result);
  } catch (error) {
    return handleRouteError(error);
  }
}
