import { StyleSheet } from 'react-native';

export const CHECK_SIZE = 24;
export const CHECK_COLOR = '#0B5ED7';
export const UNCHECKED_COLOR = '#9ca3af';

export default StyleSheet.create({
  panel: {
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  pressed: {
    opacity: 0.6,
  },
  logo: {
    width: 56,
    height: 24,
  },
  name: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  footer: {
    paddingVertical: 10,
  },
});
