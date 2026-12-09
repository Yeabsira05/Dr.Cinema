import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#BDBDBD',
    borderRadius: 6,
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  value: { fontSize: 15 },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    padding: 40,
  },
  popup: {
    backgroundColor: '#fff',
    borderRadius: 12,
    maxHeight: 400,
    paddingVertical: 8,
  },
  option: { paddingVertical: 12, paddingHorizontal: 20 },
  optionText: { fontSize: 16 },
  selected: { color: '#0B5ED7', fontWeight: '700' },
});
