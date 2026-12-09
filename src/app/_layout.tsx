import { useAuthStore } from '@/stores/use-auth-store';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';

const queryClient = new QueryClient();

export default function RootLayout() {
  const isSignedIn = useAuthStore((state) => state.token !== null);

  return (
    <QueryClientProvider client={queryClient}>
      <Stack>
        <Stack.Protected guard={isSignedIn}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="cinemas/[id]" options={{ title: 'Cinema' }} />
          <Stack.Screen name="movies/[id]" />
        </Stack.Protected>
        <Stack.Protected guard={!isSignedIn}>
          <Stack.Screen name="login" options={{ headerShown: false }} />
        </Stack.Protected>
      </Stack>
    </QueryClientProvider>
  );
}
