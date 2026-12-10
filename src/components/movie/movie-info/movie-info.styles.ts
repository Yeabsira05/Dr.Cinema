import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    gap: 12,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },

  poster: {
    width: 120,
    height: 180,
    backgroundColor: '#f3f4f6',
    borderRadius: 10,
  },

  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  summary: {
    flex: 1,
    gap: 8,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },

  secondary: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6b7280',
  },

  ratings: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  rating: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    fontSize: 13,
    fontWeight: '600',
    color: '#1e40af',
  },

  heading: {
    marginTop: 4,
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
  },

  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400',
    color: '#374151',
  },

  details: {
    gap: 8,
    marginTop: 4,
  },

  detailText: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400',
    color: '#374151',
  },

  tagline: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#6b7280',
  },

  credit: {
    fontSize: 12,
    color: '#9ca3af',
  },

  label: {
    fontWeight: '700',
    color: '#111827',
  },
});
