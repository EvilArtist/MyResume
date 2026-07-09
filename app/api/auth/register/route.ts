import { NextRequest } from 'next/server';
import {
  handleRouteError,
  jsonResponse,
} from '@/lib/api-response';
import { setAuthCookie } from '@/lib/auth/session';
import { enforceRateLimit, rateLimits } from '@/lib/rate-limit';
import { registerUser } from '@/lib/services/auth.service';
import { registerSchema } from '@/lib/validation/schemas';

export async function POST(request: NextRequest) {
  try {
    enforceRateLimit(request, 'auth:register', rateLimits.register);

    const body = registerSchema.parse(await request.json());
    const result = await registerUser(body);
    const response = jsonResponse({
      accessToken: result.accessToken,
      user: result.user,
    });
    setAuthCookie(response, result.accessToken);
    return response;
  } catch (error) {
    return handleRouteError(error);
  }
}
