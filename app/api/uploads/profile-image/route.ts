import { NextRequest } from 'next/server';
import {
  handleRouteError,
  jsonResponse,
} from '@/lib/api-response';
import { requireCurrentUser } from '@/lib/auth/get-current-user';
import { uploadProfileImage } from '@/lib/storage/blob';

export async function POST(request: NextRequest) {
  try {
    const user = await requireCurrentUser();
    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return jsonResponse({ message: 'File is required' }, 400);
    }

    const result = await uploadProfileImage(user.id, file);
    return jsonResponse(result);
  } catch (error) {
    return handleRouteError(error);
  }
}
