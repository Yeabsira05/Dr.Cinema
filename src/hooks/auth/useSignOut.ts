import { deleteStoredSession } from '@/services/token-storage';
import { useAuthStore } from '@/stores/use-auth-store';
import { useQueryClient } from '@tanstack/react-query';

// Signs the user out everywhere:
// 1. the saved session, so the next app start doesn't restore it
// 2. the in-memory session, which makes the auth gate show the login screen
// 3. all cached API data, so the next user never sees this user's data
export function useSignOut() {
  const clearSession = useAuthStore((state) => state.clearSession);
  const queryClient = useQueryClient();

  return async function signOut() {
    await deleteStoredSession();
    clearSession();
    queryClient.clear();
  };
}
