import { deleteStoredSession } from '@/services/token-storage';
import { useAuthStore } from '@/stores/use-auth-store';
import { useQueryClient } from '@tanstack/react-query';

// Signs the user out everywhere:
// 1. the saved session, so the next app start doesn't restore it
// 2. the in-memory session, which makes the auth gate show the login screen
// 3. all cached API data, so the next user never sees this user's data
//
// Steps 2 and 3 always run, even if deleting the saved session fails, so the
// user is never left signed in. Returns false when the saved session could
// not be deleted (it may be restored on the next app start).
export function useSignOut() {
  const clearSession = useAuthStore((state) => state.clearSession);
  const queryClient = useQueryClient();

  return async function signOut(): Promise<boolean> {
    let savedSessionDeleted = true;

    try {
      await deleteStoredSession();
    } catch {
      savedSessionDeleted = false;
    }

    clearSession();
    queryClient.clear();

    return savedSessionDeleted;
  };
}
