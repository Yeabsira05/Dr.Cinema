import * as SecureStore from 'expo-secure-store';
import type { StoredSession } from '@/types/auth';

// SecureStores uses the devices protected storage to save sensitive
// values, such as a login token , between app launches

// one protected storage entry containing both session values
const SESSION_KEY = 'dr-cinem-token';

// Save the token and user ID together as JSON text.
export async function saveStoredSession(session: StoredSession): Promise<void> {
  await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
}

// Read and validate the saved session.
// Return null when no session has been saved.
export async function loadStoredSession(): Promise<StoredSession | null> {
  const text = await SecureStore.getItemAsync(SESSION_KEY);

  if (text === null) return null;

  const data: unknown = JSON.parse(text);

  if (typeof data !== 'object' || data === null) {
    throw new Error('Saved session must be an object.');
  }

  if (data === null) {
    throw new Error('Saved session is missing a token.');
  }

  if (!('token' in data)) {
    throw new Error('Saved session is missing a token');
  }

  if (typeof data.token !== 'string') {
    throw new Error('Saved token must be a string');
  }

  if (!('userId' in data)) {
    throw new Error('Saved session is missing a user ID.');
  }

  if (typeof data.userId !== 'number') {
    throw new Error('Saved user ID must be a number.');
  }

  if (!Number.isInteger(data.userId)) {
    throw new Error('Saved user ID must be a whole number.');
  }

  return {
    token: data.token,
    userId: data.userId,
  };
}

// Remove the saved session when the user logs out.
export async function deleteStoredSession(): Promise<void> {
  await SecureStore.deleteItemAsync(SESSION_KEY);
}
