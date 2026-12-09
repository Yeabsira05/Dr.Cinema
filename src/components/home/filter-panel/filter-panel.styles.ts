import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  panel: {
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    padding: 12,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  field: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  label: { fontSize: 15, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: '#BDBDBD',
    borderRadius: 6,
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    width: 70,
    fontSize: 15,
  },
  applyButton: {
    backgroundColor: '#0B5ED7',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 28,
  },
  applyText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
