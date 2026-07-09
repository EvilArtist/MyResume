import {
  handleRouteError,
  jsonResponse,
} from '@/lib/api-response';
import { requireCurrentUser } from '@/lib/auth/get-current-user';
import { getMe } from '@/lib/services/auth.service';

export async function GET() {
  try {
    const user = await requireCurrentUser();
    const me = await getMe(user.id);
    return jsonResponse(me);
  } catch (error) {
    return handleRouteError(error);
  }
}
