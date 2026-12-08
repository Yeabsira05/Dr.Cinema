import type { Cinema } from '@/types/cinema';
import Ionicons from '@react-native-vector-icons/ionicons';
import { Pressable, Text, View } from 'react-native';
import styles from './cinema-card.styles';

const CHEVRON_COLOR = '#9ca3af';

type CinemaCardProps = {
  cinema: Cinema;
  onPress?: () => void; // For navigating to cinema-detail-view
};

export function CinemaCard({ cinema, onPress }: CinemaCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      onPress={onPress}
    >
      <View style={styles.info}>
        <Text style={styles.name}>{cinema.name}</Text>
        {cinema.website ? (
          <Text style={styles.website}>{cinema.website}</Text>
        ) : null}
      </View>
      <Ionicons name="chevron-forward" size={20} color={CHEVRON_COLOR} />
    </Pressable>
  );
}
