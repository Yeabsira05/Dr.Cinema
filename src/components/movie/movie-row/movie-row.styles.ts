import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flexDirection: 'row', // children side by side (poster | info | arrow)
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    gap: 14,
    backgroundColor: '#fff',
  },
  pressed: { backgroundColor: '#f3f4f6' },
  poster: {
    width: 64,
    height: 64,
    borderWidth: 1,
    borderColor: '#9E9E9E',
    backgroundColor: '#EEEEEE',
  },
  info: { flex: 1, gap: 2 }, // flex: 1 = take all leftover width
  title: { fontSize: 18, fontWeight: '700' },
  meta: { fontSize: 14, color: '#444' },
  times: { flexDirection: 'row', gap: 8, marginTop: 6 },
  chip: {
    borderWidth: 1.5,
    borderColor: '#0B5ED7',
    backgroundColor: '#E7F0FD',
    borderRadius: 6,
    paddingVertical: 3,
    paddingHorizontal: 12,
  },
  chipText: { color: '#0B5ED7', fontWeight: '700', fontSize: 15 },
});
