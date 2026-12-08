import type { Cinema } from '@/types/cinema';
import Ionicons from '@react-native-vector-icons/ionicons';
import { Pressable, Text, View } from 'react-native';

type CinemaCardProps = {
  cinema: Cinema;
  onPress?: () => void; // For navigating to cinema-detail-view
};

export function CinemaCard({ cinema, onPress }: CinemaCardProps) {
  return (
    <Pressable onPress={onPress}>
      <View>
        <Text>{cinema.name}</Text>
        <Text>{cinema.website}</Text>
        <Ionicons name="chevron-forward-outline"></Ionicons>
      </View>
    </Pressable>
  );
}
