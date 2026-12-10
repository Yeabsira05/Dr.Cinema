import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  top: { paddingHorizontal: 16, paddingBottom: 12, gap: 12 },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heading: { fontSize: 32, fontWeight: '800' },
  searchRow: { flexDirection: 'row', gap: 12 },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#9E9E9E',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  searchInput: { flex: 1, paddingVertical: 10, fontSize: 16 },
  filtersButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1.5,
    borderColor: '#0B5ED7',
    borderRadius: 8,
    paddingHorizontal: 16,
    backgroundColor: '#E7F0FD',
  },
  filtersText: { color: '#0B5ED7', fontWeight: '700', fontSize: 16 },
  empty: { textAlign: 'center', marginTop: 40, color: '#777', fontSize: 16 },
});
