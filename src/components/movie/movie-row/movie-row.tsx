import type { Movie } from '@/types/movie';
import Ionicons from '@react-native-vector-icons/ionicons';
import { Pressable, Text, View } from 'react-native';
import styles from './movie-row.styles';

const CHEVRON_COLOR = '#9ca3af';

type MovieRowProps = {
  movie: Movie;
  times: string[];
  onPress?: () => void; // To-do: route to movie detail screen when it exists
};

// one movie in the list: poster, title, year · genre, and showtime chips.
export function MovieRow({ movie, times, onPress }: MovieRowProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      onPress={onPress}
    >
      {/* grey box in place of the poster, until we have real images */}
      <View style={styles.poster} />

      <View style={styles.info}>
        <Text style={styles.title}>{movie.title}</Text>
        <Text style={styles.meta}>
          {movie.year} · {movie.genre}
        </Text>

        {/* one blue chip per showtime */}
        <View style={styles.times}>
          {times.map((time) => (
            <View key={time} style={styles.chip}>
              <Text style={styles.chipText}>{time}</Text>
            </View>
          ))}
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color={CHEVRON_COLOR} />
    </Pressable>
  );
}
