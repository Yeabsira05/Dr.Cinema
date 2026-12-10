import { saveMyServices } from '@/services/streaming';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from './query-keys';

// Saves the user's services, then refreshes everything that depends on them
export function useSaveServices() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveMyServices,
    onSuccess: () => {
      // ['me'] covers both the services and the streaming list
      return queryClient.invalidateQueries({ queryKey: ['me'] });
    },
  });
}
