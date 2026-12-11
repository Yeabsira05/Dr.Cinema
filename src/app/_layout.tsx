import { useRestoreSession } from '@/hooks/queries/use-restore-session';
import { useAuthStore } from '@/stores/use-auth-store';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { Button, Text, View } from 'react-native';

const queryClient = new QueryClient();

function AppNavigator() {
  const { isPending, isError, refetch } = useRestoreSession();

  const isSignedIn = useAuthStore(
    (state) => state.token !== null && state.user !== null,
  );

  if (isPending) {
    return <Text>Checking saved session...</Text>;
  }

  if (isError) {
    return (
      <View>
        <Text accessibilityRole="alert">
          Could not check your saved session. Please try again.
        </Text>
        <Button title="Try again" onPress={() => void refetch()} />
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Protected guard={isSignedIn}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="cinemas/[id]" options={{ title: 'Cinema' }} />
        <Stack.Screen name="movies/[id]" options={{ title: 'Movie' }} />
      </Stack.Protected>

      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppNavigator />
    </QueryClientProvider>
  );
}
