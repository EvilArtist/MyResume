import { apiRequest } from './apiClient';
import type { CvData } from '../types/cv';

export interface ProfileRecord {
  id: string;
  name: string;
  cvData: CvData;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProfileInput {
  name: string;
  cvData: CvData;
}

export interface UpdateProfileInput {
  name?: string;
  cvData?: CvData;
}

export async function listProfiles(): Promise<ProfileRecord[]> {
  return apiRequest<ProfileRecord[]>('/profiles');
}

export async function getProfile(id: string): Promise<ProfileRecord> {
  return apiRequest<ProfileRecord>(`/profiles/${id}`);
}

export async function createProfile(
  input: CreateProfileInput,
): Promise<ProfileRecord> {
  return apiRequest<ProfileRecord>('/profiles', {
    method: 'POST',
    body: input,
  });
}

export async function updateProfile(
  id: string,
  input: UpdateProfileInput,
): Promise<ProfileRecord> {
  return apiRequest<ProfileRecord>(`/profiles/${id}`, {
    method: 'PATCH',
    body: input,
  });
}

export async function deleteProfile(id: string): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(`/profiles/${id}`, {
    method: 'DELETE',
  });
}
