import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },

  content: {
    flexGrow: 1,
    padding: 16,
    paddingBottom: 32,
  },

  item: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },

  showtimes: {
    gap: 6,
    marginTop: 8,
    paddingHorizontal: 12,
    paddingBottom: 8,
  },

  showingToday: {
    color: '#15803d',
    fontSize: 14,
    fontWeight: '700',
  },

  cinema: {
    color: '#374151',
    fontSize: 14,
    lineHeight: 20,
  },

  cinemaName: {
    fontWeight: '600',
  },

  notice: {
    color: '#6b7280',
    marginBottom: 12,
  },

  noticeContainer: {
    gap: 8,
    marginBottom: 12,
  },
});
