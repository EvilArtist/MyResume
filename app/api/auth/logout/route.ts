import {
  handleRouteError,
  jsonResponse,
} from '@/lib/api-response';
import { clearAuthCookie } from '@/lib/auth/session';

export async function POST() {
  try {
    const response = jsonResponse({ message: 'Logged out' });
    clearAuthCookie(response);
    return response;
  } catch (error) {
    return handleRouteError(error);
  }
}
