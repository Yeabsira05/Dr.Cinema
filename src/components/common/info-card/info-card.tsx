import Ionicons from '@react-native-vector-icons/ionicons';
import { type ComponentProps } from 'react';
import { Text, View } from 'react-native';

type IconName = ComponentProps<typeof Ionicons>['name'];

type InfoCardProps = {
  icon: IconName;
  info: string;
};

export function InfoCard({ icon, info }: InfoCardProps) {
  return (
    <View style={{ flexDirection: 'row', gap: 4 }}>
      <Ionicons name={icon} />
      <Text>{info}</Text>
    </View>
  );
}
