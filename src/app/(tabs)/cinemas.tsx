import { CinemasView } from '@/views/cinema/cinemas-view/cinema-view';
import { StyleSheet } from 'react-native';

export default function Tab() {
  return <CinemasView />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
