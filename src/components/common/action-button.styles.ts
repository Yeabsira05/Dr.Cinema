import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  base: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Strong, full-size button for the main action on a screen (e.g. Sign in)
  primary: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  primaryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Muted, smaller button for secondary actions (e.g. Try again)
  secondary: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  secondaryText: {
    color: '#374151',
    fontSize: 15,
    fontWeight: '500',
  },

  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.5,
  },
});
