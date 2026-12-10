import { useState } from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import { ActionButton } from '@/components/common/action-button';
import { EmptyState } from '@/components/common/empty-state/empty-state';
import type { ApiTrailer } from '@/types/api/movie';
import styles from './movie-trailer.styles';

type MovieTrailerProps = {
  trailers?: ApiTrailer[] | null;
};

export function MovieTrailer({ trailers }: MovieTrailerProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Pick the first YouTube trailer with a usable video ID.
  const trailer = trailers?.find(
    (item) => item.type === 'youtube' && item.youtubeId?.trim(),
  );

  if (!trailer) {
    return <EmptyState message="No trailer available." />;
  }

  return (
    <View style={styles.container}>
      <ActionButton
        label={isOpen ? 'Hide trailer' : 'Watch trailer'}
        onPress={() => setIsOpen(!isOpen)}
      />

      {isOpen && (
        <View style={styles.player}>
          <WebView
            source={{
              uri: `https://www.youtube.com/embed/${trailer.youtubeId}?playsinline=1`,
            }}
            style={styles.webview}
            allowsInlineMediaPlayback
            allowsFullscreenVideo
          />
        </View>
      )}
    </View>
  );
}
