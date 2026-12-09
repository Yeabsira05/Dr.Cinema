import Ionicons from '@react-native-vector-icons/ionicons';
import type { ComponentProps } from 'react';
import { Pressable, Text } from 'react-native';
import styles, { ICON_COLOR, ICON_SIZE } from './info-row.styles';

type IconName = ComponentProps<typeof Ionicons>['name'];

type InfoRowProps = {
  icon: IconName;
  value: string | null; // null shows the fallback text instead
  fallback?: string; // shown when value is missing
  onPress?: () => void; // makes the row tappable and styles it as a link
};

export function InfoRow({
  icon,
  value,
  fallback = 'Not available',
  onPress,
}: InfoRowProps) {
  const isMissing = value === null;
  const isLink = !isMissing && onPress !== undefined;

  return (
    <Pressable
      style={({ pressed }) => [styles.row, isLink && pressed && styles.pressed]}
      onPress={isLink ? onPress : undefined}
      disabled={!isLink}
      accessibilityRole={isLink ? 'link' : undefined}
    >
      <Ionicons name={icon} size={ICON_SIZE} color={ICON_COLOR} />
      <Text
        style={[styles.text, isLink && styles.link, isMissing && styles.missing]}
      >
        {isMissing ? fallback : value}
      </Text>
    </Pressable>
  );
}
