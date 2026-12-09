import { InfoCard } from '@/components/common/info-card/info-card';
import { Cinema } from '@/types/cinema';
import { View } from 'react-native';

type CinemaDetailCardProps = {
  cinema: Cinema;
  onPress?: () => void;
};

export function CinemaInfoCard({ cinema }: CinemaDetailCardProps) {
  // location, address
  // phone, phone
  // link?, website

  return (
    <View>
      <InfoCard
        icon="location"
        info={cinema.address ?? 'No address available'}
      />
      <InfoCard
        icon="call"
        info={cinema.phone ?? 'No phone number available'}
      />
      <InfoCard
        icon="globe-outline"
        info={cinema.website ?? 'No website available'}
      />
    </View>
  );
}
