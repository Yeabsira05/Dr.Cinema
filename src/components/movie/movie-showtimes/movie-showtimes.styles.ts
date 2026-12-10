import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    gap: 12,
    marginTop: 16,
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  cinema: {
    gap: 8,
    paddingVertical: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  times: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  ticket: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#eff6ff',
  },
  time: {
    color: '#1e40af',
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.6,
  },
});
