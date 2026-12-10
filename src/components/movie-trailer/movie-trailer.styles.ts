import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    gap: 12,
    marginVertical: 16,
  },
  player: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#000',
    borderRadius: 10,
    overflow: 'hidden',
  },
  webview: {
    flex: 1,
    backgroundColor: '#000',
  },
});
