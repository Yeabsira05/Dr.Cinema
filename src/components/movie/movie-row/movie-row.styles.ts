import { StyleSheet } from 'react-native';

export const CHEVRON_COLOR = '#9ca3af';

export default StyleSheet.create({
  container: {
    flexDirection: 'row', // poster | info | arrow
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    gap: 14,
    backgroundColor: '#fff',
  },
  pressed: { backgroundColor: '#f3f4f6' },
  poster: {
    width: 56,
    height: 84, // posters are 2:3
    borderRadius: 6,
    backgroundColor: '#EEEEEE',
  },
  info: { flex: 1, gap: 2 }, // take all leftover width
  title: { fontSize: 17, fontWeight: '700', color: '#111827' },
  meta: { fontSize: 14, color: '#4b5563' },
  times: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 },
});
