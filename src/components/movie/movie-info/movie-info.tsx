import { InfoRow } from '@/components/common/info-row/info-row';
import { WatchlistButton } from '@/components/watchlist/watchlist-button';
import type { MovieDetail } from '@/types/movie';
import { formatAgeRating } from '@/utils/movie/format-age-rating';
import { Image } from 'expo-image';
import { Linking, Text, View } from 'react-native';
import styles from './movie-info.styles';

type MovieInfoProps = {
  movie: MovieDetail;
};

export function MovieInfo({ movie }: MovieInfoProps) {
  const facts = [
    movie.year ?? 'Year unknown',
    movie.duration ? `${movie.duration} min` : 'Duration unknown',
    formatAgeRating(movie.ageRating),
  ].join(' · ');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {movie.poster ? (
          <Image
            source={movie.poster}
            style={styles.poster}
            contentFit="cover"
            accessibilityLabel={`${movie.title} poster`}
          />
        ) : (
          <View style={[styles.poster, styles.placeholder]}>
            <Text style={styles.secondary}>No poster</Text>
          </View>
        )}

        <View style={styles.summary}>
          <Text style={styles.title}>{movie.title}</Text>
          {movie.tagline ? (
            <Text style={styles.tagline}>{movie.tagline}</Text>
          ) : null}

          <Text style={styles.secondary}>{facts}</Text>

          {movie.genres.length > 0 ? (
            <Text style={styles.secondary}>{movie.genres.join(' · ')}</Text>
          ) : null}

          <View style={styles.ratings}>
            <Text style={styles.rating}>
              IMDb: {movie.imdbRating ?? 'N/A'}
            </Text>
            <Text style={styles.rating}>
              Rotten Tomatoes:{' '}
              {movie.rtRating === null ? 'N/A' : `${movie.rtRating}%`}
            </Text>
          </View>

          <WatchlistButton key={movie.id} movieId={movie.id} />
        </View>
      </View>

      <Text style={styles.heading}>About</Text>
      <Text style={styles.body}>
        {movie.plot ?? 'No description available.'}
      </Text>

      <View style={styles.details}>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Release: </Text>
          {movie.releaseDate ?? 'Not announced'}
          {' · '}
          {movie.language ?? 'Language unavailable'}
        </Text>

        <Text style={styles.detailText}>
          <Text style={styles.label}>Director: </Text>
          {movie.directors.join(', ') || 'Not available'}
        </Text>

        <Text style={styles.detailText}>
          <Text style={styles.label}>Cast: </Text>
          {movie.cast.join(', ') || 'Not available'}
        </Text>
      </View>

      {/* Required attribution: link back to the movie on kvikmyndir.is */}
      <InfoRow
        icon="open-outline"
        value="View on kvikmyndir.is"
        onPress={() => Linking.openURL(movie.kvikmyndirUrl)}
      />
      <Text style={styles.credit}>Movie data: kvikmyndir.is</Text>
    </View>
  );
}
