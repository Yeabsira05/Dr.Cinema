import { ActivityIndicator, Text, View } from 'react-native';
import styles, { SPINNER_COLOR } from './loading-state.styles';

type LoadingStateProps = {
  message?: string; // e.g. "Loading cinemas…"
};

export function LoadingState({ message }: LoadingStateProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={SPINNER_COLOR} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}
