import Ionicons from '@react-native-vector-icons/ionicons';
import { ComponentProps } from 'react';
import { Text, View } from 'react-native';

type IconName = ComponentProps<typeof Ionicons>['name'];

type EmptyStateProps = {
  message: string;
  icon?: IconName; // can use the relevant tab icon if we want
};

export function EmptyState({
  message,
  icon = 'file-tray-outline',
}: EmptyStateProps) {
  return (
    <View>
      <Ionicons name={icon}></Ionicons>
      <Text>{message}</Text>
    </View>
  );
}
