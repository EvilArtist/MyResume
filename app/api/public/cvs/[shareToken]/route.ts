import { NextRequest } from 'next/server';
import {
  handleRouteError,
  jsonResponse,
} from '@/lib/api-response';
import { enforceRateLimit, rateLimits } from '@/lib/rate-limit';
import { getSharedCv } from '@/lib/services/public.service';

interface RouteContext {
  params: Promise<{ shareToken: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  try {
    enforceRateLimit(request, 'public:cv', rateLimits.publicCv);

    const { shareToken } = await context.params;
    const result = await getSharedCv(shareToken);
    return jsonResponse(result);
  } catch (error) {
    return handleRouteError(error);
  }
}
