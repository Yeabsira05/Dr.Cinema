import { useAuthStore } from '@/stores/use-auth-store';

const API_URL = 'https://kvikmyndir.is/api/v2';

// TODO, add query parameter handling example ?type=wannasee when needed or annoying to type them manually

type HttpMethod = 'GET' | 'POST' | 'PUT';

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request<T>(
  endpoint: string,
  method: HttpMethod,
  body?: unknown,
): Promise<T> {
  const apiKey = process.env.EXPO_PUBLIC_KVIKMYNDIR_KEY;
  const session = useAuthStore.getState();
  const jsonBody = body === undefined ? undefined : JSON.stringify(body);

  if (!apiKey) {
    throw new Error(`Missing required apiKey`);
  }
  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    body: jsonBody,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',

      Authorization: `Bearer ${apiKey}`,

      ...(session.token &&
        session.user && {
          'X-User-Token': session.token,
          'X-User-Id': String(session.user.id),
        }),
    },
  });
  if (!response.ok) {
    throw new ApiError(response.status, `Request failed (${response.status})`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const apiClient = {
  get: <T>(url: string) => request<T>(url, 'GET'),

  post: <T>(url: string, body?: unknown) => request<T>(url, 'POST', body),

  put: <T>(url: string, body?: unknown) => request<T>(url, 'PUT', body),
};
