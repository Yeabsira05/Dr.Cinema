import { StyleSheet } from 'react-native';

export const ICON_SIZE = 20;
export const ICON_COLOR = '#6b7280';

export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 6,
  },
  pressed: {
    opacity: 0.6,
  },
  text: {
    flex: 1, // long values wrap instead of running off screen
    fontSize: 16,
    color: '#111827',
  },
  link: {
    color: '#2563eb',
  },
  missing: {
    color: '#9ca3af',
    fontStyle: 'italic',
  },
});
