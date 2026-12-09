import { useQuery } from '@tanstack/react-query';
import { validateSession } from '@/services/auth';
import {
  deleteStoredSession,
  loadStoredSession,
} from '@/services/token-storage';
import { useAuthStore } from '@/stores/use-auth-store';
import { queryKeys } from './query-keys';

export function useRestoreSession() {
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);

  return useQuery({
    queryKey: queryKeys.sessionStartup,

    queryFn: async () => {
      const savedSession = await loadStoredSession();

      if (savedSession === null) {
        clearSession();
        return true;
      }

      const response = await validateSession(savedSession);

      if (!response.data.valid) {
        await deleteStoredSession();
        clearSession();
        return true;
      }

      // Restore the token and the user returned by the server.
      setSession(savedSession.token, response.data.user);

      return true;
    },

    // Run this check at startup, rather than on every focus/reconnect.
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false,
  });
}
