import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  top: {
    padding: 16,
    gap: 12,
  },
  saveError: {
    color: '#b00020',
  },
  listContent: {
    flexGrow: 1, // lets the empty / loading states center in the space left
  },
});
