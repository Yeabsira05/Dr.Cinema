import { LoginForm } from '@/components/auth/login-form/login-form';
import type { LoginCredentials } from '@/types/auth';
import { Text, View } from 'react-native';
import styles from './login.styles';
import { useMutation } from '@tanstack/react-query';
import { login } from '@/services/auth';
import { saveStoredSession } from '@/services/token-storage';
import { useAuthStore } from '@/stores/use-auth-store';

export function LoginView() {
  const setSession = useAuthStore((state) => state.setSession);
  // Set up the login mutation and track its request state.
  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      // Send the login request and receive the user and the token
      const result = await login(credentials);

      // Save the token before considering this opearation succesful.
      await saveStoredSession({
        token: result.data.token,
        userId: result.data.user.id,
      });

      return result;
    },
    onSuccess: (result) => {
      setSession(result.data.token, result.data.user);
    },
  });

  // Run login wiht the supplied credenitlas
  function handleLogin(credentials: LoginCredentials) {
    loginMutation.mutate(credentials);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dr. Cinema</Text>
      <Text style={styles.subtitle}>
        Sign in with your kvikmyndir.is account
      </Text>

      <LoginForm
        onSubmit={handleLogin}
        isSubmitting={loginMutation.isPending}
      />

      {loginMutation.isError && (
        <Text accessibilityRole="alert">{loginMutation.error.message}</Text>
      )}
    </View>
  );
}
