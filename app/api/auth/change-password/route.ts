import { NextRequest } from 'next/server';
import {
  handleRouteError,
  jsonResponse,
} from '@/lib/api-response';
import { requireCurrentUser } from '@/lib/auth/get-current-user';
import { enforceRateLimit, rateLimits } from '@/lib/rate-limit';
import { changePassword } from '@/lib/services/auth.service';
import { changePasswordSchema } from '@/lib/validation/schemas';

export async function PATCH(request: NextRequest) {
  try {
    enforceRateLimit(request, 'auth:change-password', rateLimits.changePassword);

    const user = await requireCurrentUser();
    const body = changePasswordSchema.parse(await request.json());
    const result = await changePassword(user.id, body);
    return jsonResponse(result);
  } catch (error) {
    return handleRouteError(error);
  }
}
