import { StyleSheet } from 'react-native';

export const ICON_SIZE = 40;
export const ICON_COLOR = '#9ca3af';

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
    gap: 16,
  },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    fontSize: 16,
    lineHeight: 22,
    color: '#6b7280',
    textAlign: 'center',
    maxWidth: 280,
  },
});
