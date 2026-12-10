import { Image, Text, View } from 'react-native';
import type { ApiMovie } from '@/types/api/movie';
import styles from './movie-info.styles';
import { WatchlistButton } from '@/components/watchlist/watchlist-button';

type MovieInfoProps = {
  movie: ApiMovie;
};

export function MovieInfo({ movie }: MovieInfoProps) {
  const genres = movie.genres_names?.join(' · ');
  const cast = movie.cast?.map((person) => person.name).join(', ');
  const directors = movie.directors?.map((person) => person.name).join(', ');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {movie.poster ? (
          <Image
            source={{ uri: movie.poster }}
            style={styles.poster}
            resizeMode="cover"
            accessibilityLabel={`${movie.title} poster`}
          />
        ) : (
          <View style={[styles.poster, styles.placeholder]}>
            <Text style={styles.secondary}>No poster</Text>
          </View>
        )}

        <View style={styles.summary}>
          <Text style={styles.title}>{movie.title}</Text>

          <Text style={styles.secondary}>
            {movie.year ?? 'Year unknown'}
            {' · '}
            {movie.runtime == null
              ? 'Duration unknown'
              : `${movie.runtime} min`}
            {' · '}
            {movie.pg_is || 'Age unavailable'}
          </Text>

          {genres ? <Text style={styles.secondary}>{genres}</Text> : null}

          <View style={styles.ratings}>
            <Text style={styles.rating}>
              IMDb: {movie.ratings?.imdb ?? 'N/A'}
            </Text>

            <Text style={styles.rating}>
              Rotten Tomatoes:{' '}
              {movie.ratings?.rotten_critics == null
                ? 'N/A'
                : `${movie.ratings.rotten_critics}%`}
            </Text>
          </View>
          <WatchlistButton key={movie.id} movieId={movie.id} />
        </View>
      </View>

      <Text style={styles.heading}>About</Text>
      <Text style={styles.body}>
        {movie.plot || 'No description available.'}
      </Text>

      <View style={styles.details}>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Release: </Text>
          {movie.premiere_is || 'Not announced'}
          {' · '}
          {movie.language || 'Language unavailable'}
        </Text>

        <Text style={styles.detailText}>
          <Text style={styles.label}>Director: </Text>
          {directors || 'Not available'}
        </Text>

        <Text style={styles.detailText}>
          <Text style={styles.label}>Cast: </Text>
          {cast || 'Not available'}
        </Text>
      </View>
    </View>
  );
}
