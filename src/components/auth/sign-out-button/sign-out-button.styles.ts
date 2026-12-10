import { StyleSheet } from 'react-native';

export const ICON_SIZE = 34;
export const ICON_COLOR = '#4b5563';

export default StyleSheet.create({
  button: {
    padding: 6, // bigger tap area than the icon itself
    borderRadius: 20,
  },
  pressed: {
    backgroundColor: '#f3f4f6',
  },
});
