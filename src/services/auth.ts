import type {
  LoginCredentials,
  LoginResponse,
  SessionResponse,
  StoredSession,
} from '@/types/auth';
import { ApiError, apiClient } from './api-client';

export async function login(
  credentials: LoginCredentials,
): Promise<LoginResponse> {
  try {
    const result = await apiClient.post<LoginResponse>(
      '/auth/login',
      credentials,
    );

    if (!result.data?.token || !result.data?.user) {
      throw new Error('The server returned an invalid login response.');
    }

    return result;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      throw new Error('Sign-in was rejected. Check your credentials.');
    }

    throw error;
  }
}

export async function validateSession(
  session: StoredSession,
): Promise<SessionResponse> {
  return apiClient.post<SessionResponse>('/auth/session', {
    user_id: session.userId,
    auth_token: session.token,
  });
}
