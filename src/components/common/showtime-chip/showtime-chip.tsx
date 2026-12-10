import { Pressable, Text } from 'react-native';
import styles from './showtime-chip.styles';

type ShowtimeChipProps = {
  time: string; // "HH:MM"
  onPress?: () => void; // e.g. open the ticket link; plain chip when left out
};

// The blue "18:00" chip used for showtimes across the app
export function ShowtimeChip({ time, onPress }: ShowtimeChipProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
    >
      <Text style={styles.text}>{time}</Text>
    </Pressable>
  );
}
