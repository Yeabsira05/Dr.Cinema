import Ionicons from '@react-native-vector-icons/ionicons';
import { type ComponentProps, type ReactNode } from 'react';
import { Text, View } from 'react-native';
import styles, { ICON_COLOR, ICON_SIZE } from './empty-state.styles';

type IconName = ComponentProps<typeof Ionicons>['name'];

type EmptyStateProps = {
  message: string;
  icon?: IconName; // can use the relevant tab icon if we want
  children?: ReactNode;
};

export function EmptyState({
  message,
  icon = 'file-tray-outline',
  children,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={ICON_SIZE} color={ICON_COLOR} />
      </View>
      <Text style={styles.message}>{message}</Text>
      {children}
    </View>
  );
}
