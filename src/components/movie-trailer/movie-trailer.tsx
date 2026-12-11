import { useState } from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import { ActionButton } from '@/components/common/action-button';
import { EmptyState } from '@/components/common/empty-state/empty-state';
import styles from './movie-trailer.styles';

type MovieTrailerProps = {
  youtubeId: string | null; // null = this movie has no trailer
};

export function MovieTrailer({ youtubeId }: MovieTrailerProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!youtubeId) {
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
              uri: `https://www.youtube.com/embed/${youtubeId}?playsinline=1`,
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
