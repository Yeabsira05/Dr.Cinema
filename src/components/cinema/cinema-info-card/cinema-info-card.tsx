import { InfoRow } from '@/components/common/info-row/info-row';
import type { Cinema } from '@/types/cinema';
import { Linking, View } from 'react-native';
import styles from './cinema-info-card.styles';

type CinemaInfoCardProps = {
  cinema: Cinema;
};

// "Smáralind, 201 Kópavogur" — the spec asks for the address including the city
function formatAddress(cinema: Cinema): string | null {
  const parts = [cinema.address, cinema.city].filter(
    (part): part is string => !!part,
  );
  return parts.length > 0 ? parts.join(', ') : null;
}

export function CinemaInfoCard({ cinema }: CinemaInfoCardProps) {
  const { phone, website } = cinema;

  return (
    <View style={styles.card}>
      <InfoRow
        icon="location-outline"
        value={formatAddress(cinema)}
        fallback="No address available"
      />
      <InfoRow
        icon="call-outline"
        value={phone}
        fallback="No phone number available"
        onPress={phone ? () => Linking.openURL(`tel:${phone}`) : undefined}
      />
      <InfoRow
        icon="globe-outline"
        value={website}
        fallback="No website available"
        onPress={website ? () => Linking.openURL(website) : undefined}
      />
    </View>
  );
}
