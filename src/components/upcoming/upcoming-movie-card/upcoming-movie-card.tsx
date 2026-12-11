import { Image, Pressable, Text, View } from 'react-native';
import type { UpcomingMovie } from '@/types/upcoming';
import { formatDate } from '@/utils/common/format-date';
import { styles } from './upcoming-movie-card.styles';

type UpcomingMovieCardProps = {
  movie: UpcomingMovie;
  onPress: (movieId: number) => void;
};

export function UpcomingMovieCard({ movie, onPress }: UpcomingMovieCardProps) {
  return (
    <Pressable
      onPress={() => onPress(movie.id)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${movie.title}`}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      {movie.poster ? (
        <Image
          source={{ uri: movie.poster }}
          style={styles.poster}
          resizeMode="cover"
          accessibilityLabel={`${movie.title} poster`}
        />
      ) : (
        <View style={[styles.poster, styles.placeholder]}>
          <Text>No poster</Text>
        </View>
      )}

      <View style={styles.details}>
        <Text style={styles.title}>{movie.title}</Text>
        <Text>
          Release date:{' '}
          {movie.releaseDate ? formatDate(movie.releaseDate) : 'Not announced'}
        </Text>
      </View>
    </Pressable>
  );
}
