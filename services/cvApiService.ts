import { apiRequest } from './apiClient';
import type { CvData, ThemeConfig } from '../types/cv';

export interface CvRecord {
  id: string;
  name: string;
  profileId: string | null;
  cvData: CvData;
  themeConfig: ThemeConfig;
  shareToken: string | null;
  sharedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CvListItem {
  id: string;
  name: string;
  profileId: string | null;
  shareToken: string | null;
  sharedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCvInput {
  name: string;
  cvData: CvData;
  themeConfig: ThemeConfig;
  profileId?: string;
}

export interface UpdateCvInput {
  name?: string;
  cvData?: CvData;
  themeConfig?: ThemeConfig;
}

export interface ShareResponse {
  shareToken: string;
  shareUrl: string;
}

export async function listCvs(): Promise<CvListItem[]> {
  return apiRequest<CvListItem[]>('/cvs');
}

export async function getCv(id: string): Promise<CvRecord> {
  return apiRequest<CvRecord>(`/cvs/${id}`);
}

export async function createCv(input: CreateCvInput): Promise<CvRecord> {
  return apiRequest<CvRecord>('/cvs', {
    method: 'POST',
    body: input,
  });
}

export async function updateCv(
  id: string,
  input: UpdateCvInput,
): Promise<CvRecord> {
  return apiRequest<CvRecord>(`/cvs/${id}`, {
    method: 'PATCH',
    body: input,
  });
}

export async function deleteCv(id: string): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(`/cvs/${id}`, {
    method: 'DELETE',
  });
}

export async function enableShare(id: string): Promise<ShareResponse> {
  return apiRequest<ShareResponse>(`/cvs/${id}/share`, {
    method: 'POST',
  });
}

export async function disableShare(id: string): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(`/cvs/${id}/share`, {
    method: 'DELETE',
  });
}

export async function regenerateShare(id: string): Promise<ShareResponse> {
  return apiRequest<ShareResponse>(`/cvs/${id}/share/regenerate`, {
    method: 'POST',
  });
}

export interface PublicCvResponse {
  cvData: CvData;
  themeConfig: ThemeConfig;
}

export async function getPublicCv(shareToken: string): Promise<PublicCvResponse> {
  return apiRequest<PublicCvResponse>(`/public/cvs/${shareToken}`);
}
