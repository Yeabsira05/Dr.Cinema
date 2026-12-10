import { CinemaDetailView } from '@/views/cinema/cinema-detail-view/cinema-detail-view';
import { useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';

export default function CinemaDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const cinemaId = Number(id);

  if (!Number.isInteger(cinemaId) || cinemaId <= 0) {
    return <Text>Invalid cinema ID.</Text>;
  }

  return <CinemaDetailView cinemaId={cinemaId} />;
}
