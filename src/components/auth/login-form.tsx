import { useState } from "react";
import { ActionButton } from "@/components/common/action-button";
import { styles } from "./login-form.styles";
import type { LoginCredentials } from "@/types/auth";
import { Text, TextInput, View } from "react-native";

type LoginFormProps = {
  onSubmit: (credentials: LoginCredentials) => void;
  isSubmitting?: boolean;
};

export function LoginForm({ onSubmit, isSubmitting = false }: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  function handleSubmit() {
    const trimmedUsername = username.trim();

    const nextUsernameError = trimmedUsername
      ? ""
      : "Enter your username or email.";
    const nextPasswordError = password ? "" : "Enter your password.";

    setUsernameError(nextUsernameError);
    setPasswordError(nextPasswordError);

    if (nextUsernameError || nextPasswordError) {
      return;
    }

    onSubmit({
      username: trimmedUsername,
      password,
    });
  }

  return (
    <View style={styles.container}>
      <Text>Username or email</Text>
      <TextInput
        style={styles.input}
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        autoCorrect={false}
        placeholder="Enter username or email"
      />
      {usernameError !== "" && (
        <Text style={styles.error}>{usernameError}</Text>
      )}
      <Text>Password</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="Enter a password"
      />
      {passwordError !== "" && (
        <Text style={styles.error}>{passwordError}</Text>
      )}
      <View>
        <ActionButton
          label={isSubmitting ? "Signing in…" : "Sign in"}
          onPress={handleSubmit}
          disabled={isSubmitting}
        />
      </View>
    </View>
  );
}
