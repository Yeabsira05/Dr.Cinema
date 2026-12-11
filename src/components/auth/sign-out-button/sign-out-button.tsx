import { useSignOut } from '@/hooks/auth/use-sign-out';
import Ionicons from '@react-native-vector-icons/ionicons';
import { Alert, Pressable } from 'react-native';
import styles, { ICON_COLOR, ICON_SIZE } from './sign-out-button.styles';

// Icon button that asks for confirmation before signing out
export function SignOutButton() {
  const signOut = useSignOut();

  async function handleSignOut() {
    const savedSessionDeleted = await signOut();

    if (!savedSessionDeleted) {
      Alert.alert(
        'Signed out',
        "Your saved login couldn't be removed from this device, so you may be signed in again the next time the app starts.",
      );
    }
  }

  function confirmSignOut() {
    Alert.alert('Sign out?', 'You will need to sign in again to continue.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: handleSignOut },
    ]);
  }

  return (
    <Pressable
      onPress={confirmSignOut}
      accessibilityRole="button"
      accessibilityLabel="Sign out"
      hitSlop={8}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Ionicons name="log-out-outline" size={ICON_SIZE} color={ICON_COLOR} />
    </Pressable>
  );
}
