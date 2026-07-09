import { NextRequest } from 'next/server';
import {
  handleRouteError,
  jsonResponse,
} from '@/lib/api-response';
import { requireCurrentUser } from '@/lib/auth/get-current-user';
import { createCv, listCvs } from '@/lib/services/cvs.service';
import { createCvSchema } from '@/lib/validation/schemas';

export async function GET() {
  try {
    const user = await requireCurrentUser();
    const cvs = await listCvs(user.id);
    return jsonResponse(cvs);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireCurrentUser();
    const body = createCvSchema.parse(await request.json());
    const cv = await createCv(user.id, body);
    return jsonResponse(cv, 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
