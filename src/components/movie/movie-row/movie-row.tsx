import { ShowtimeChip } from '@/components/common/showtime-chip/showtime-chip';
import type { MovieSummary, Screening } from '@/types/movie';
import Ionicons from '@react-native-vector-icons/ionicons';
import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';
import styles, { CHEVRON_COLOR } from './movie-row.styles';

type MovieRowProps = {
  movie: MovieSummary;
  screenings: Screening[];
  onPress?: () => void;
};

// One movie in a list: poster, title, year · genres, and showtime chips
export function MovieRow({ movie, screenings, onPress }: MovieRowProps) {
  const meta = [movie.year, movie.genres.join(', ')].filter(Boolean).join(' · ');

  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      onPress={onPress}
    >
      {movie.poster ? (
        <Image source={movie.poster} style={styles.poster} contentFit="cover" />
      ) : (
        <View style={styles.poster} />
      )}

      <View style={styles.info}>
        <Text style={styles.title}>{movie.title}</Text>
        {meta ? <Text style={styles.meta}>{meta}</Text> : null}

        <View style={styles.times}>
          {screenings.map((screening) => (
            // purchaseUrl is unique; the same time can appear twice (two halls)
            <ShowtimeChip key={screening.purchaseUrl} time={screening.time} />
          ))}
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color={CHEVRON_COLOR} />
    </Pressable>
  );
}
