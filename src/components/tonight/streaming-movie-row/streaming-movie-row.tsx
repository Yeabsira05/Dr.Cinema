import type { TonightMovie } from '@/utils/streaming/filter-streaming-movies';
import Ionicons from '@react-native-vector-icons/ionicons';
import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';
import styles, { CHEVRON_COLOR } from './streaming-movie-row.styles';

type StreamingMovieRowProps = {
  movie: TonightMovie;
  onPress?: () => void;
};

// One streamable movie: poster, title, "Netflix · 118 min"
export function StreamingMovieRow({ movie, onPress }: StreamingMovieRowProps) {
  const services = movie.offers.map((offer) => offer.providerName).join(', ');
  const meta = [services, movie.duration ? `${movie.duration} min` : null]
    .filter(Boolean)
    .join(' · ');
  const leavingDate = movie.offers.find((offer) => offer.leavingDate)
    ?.leavingDate;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      {movie.poster ? (
        <Image source={movie.poster} style={styles.poster} contentFit="cover" />
      ) : (
        <View style={styles.poster} />
      )}

      <View style={styles.info}>
        <Text style={styles.title}>{movie.title}</Text>
        {meta ? <Text style={styles.meta}>{meta}</Text> : null}
        {leavingDate ? (
          <Text style={styles.leaving}>Leaving {leavingDate}</Text>
        ) : null}
      </View>

      <Ionicons name="chevron-forward" size={20} color={CHEVRON_COLOR} />
    </Pressable>
  );
}
