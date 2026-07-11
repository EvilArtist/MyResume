import { apiRequest } from './apiClient';

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
}

interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

export interface RegisterInput {
  email: string;
  password: string;
  name?: string;
  website?: string;
}

export interface LoginInput {
  email: string;
  password: string;
  website?: string;
}

export interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
  website?: string;
}

export async function register(input: RegisterInput): Promise<AuthUser> {
  const result = await apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: input,
  });
  return result.user;
}

export async function login(input: LoginInput): Promise<AuthUser> {
  const result = await apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: input,
  });
  return result.user;
}

export async function logout(): Promise<void> {
  await apiRequest<{ message: string }>('/auth/logout', {
    method: 'POST',
  });
}

export async function getMe(): Promise<AuthUser> {
  return apiRequest<AuthUser>('/auth/me');
}

export async function changePassword(
  input: ChangePasswordInput,
): Promise<{ message: string }> {
  return apiRequest<{ message: string }>('/auth/change-password', {
    method: 'PATCH',
    body: input,
  });
}

export interface AgentTokenResponse {
  token: string;
  expiresAt: string;
  expiresInSeconds: number;
  usage: {
    header: string;
    baseUrl: string;
    endpoints: Array<{
      method: string;
      path: string;
      description: string;
    }>;
  };
}

export async function generateAgentToken(): Promise<AgentTokenResponse> {
  return apiRequest<AgentTokenResponse>('/auth/agent-token', {
    method: 'POST',
  });
}
