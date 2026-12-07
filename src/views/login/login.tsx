import { LoginForm } from "@/components/auth/login-form";
import type { LoginCredentials } from "@/types/auth";
import { Alert, Text, View } from "react-native";
import styles from "./login.styles";

export function LoginView() {
  function handleLogin(_credentials: LoginCredentials) {
    Alert.alert("Form valid", "Ready to connect to the login API.");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dr. Cinema</Text>
      <Text style={styles.subtitle}>
        Sign in with your kvikmyndir.is account
      </Text>

      <LoginForm onSubmit={handleLogin} />
    </View>
  );
}
