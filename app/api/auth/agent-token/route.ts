import { NextRequest } from 'next/server';
import {
  handleRouteError,
  jsonResponse,
} from '@/lib/api-response';
import { requireCurrentUser } from '@/lib/auth/get-current-user';
import {
  AGENT_TOKEN_EXPIRES_SECONDS,
  signAgentToken,
} from '@/lib/auth/jwt';
import { config } from '@/lib/config';
import { enforceRateLimit, rateLimits } from '@/lib/rate-limit';

const agentApiEndpoints = [
  {
    method: 'GET',
    path: '/api/cvs',
    description: 'List resumes (metadata only)',
  },
  {
    method: 'POST',
    path: '/api/cvs',
    description: 'Create a resume',
  },
  {
    method: 'GET',
    path: '/api/cvs/:id',
    description: 'Get resume details including cvData and themeConfig (JSON)',
  },
  {
    method: 'PATCH',
    path: '/api/cvs/:id',
    description: 'Update a resume',
  },
] as const;

export async function POST(request: NextRequest) {
  try {
    enforceRateLimit(request, 'auth:agent-token', rateLimits.agentToken);

    const user = await requireCurrentUser();
    const token = await signAgentToken(user);
    const expiresAt = new Date(
      Date.now() + AGENT_TOKEN_EXPIRES_SECONDS * 1000,
    ).toISOString();

    return jsonResponse({
      token,
      expiresAt,
      expiresInSeconds: AGENT_TOKEN_EXPIRES_SECONDS,
      usage: {
        header: 'Authorization: Bearer <token>',
        baseUrl: config.appUrl,
        endpoints: agentApiEndpoints,
      },
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
