import { apiRequest } from './apiClient';

export async function uploadProfileImage(file: File): Promise<{ url: string }> {
  const formData = new FormData();
  formData.append('file', file);

  return apiRequest<{ url: string }>('/uploads/profile-image', {
    method: 'POST',
    body: formData,
  });
}
