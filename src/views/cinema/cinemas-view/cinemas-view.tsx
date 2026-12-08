import { CinemaList } from '@/components/cinema/cinema-list/cinema-list';
import { MOCK_CINEMAS } from '@/mocks/cinemas.mock';

export function CinemasView() {
  return (
    <CinemaList
      cinemas={MOCK_CINEMAS} // TODO: replace with useCinemas()
      onPress={(cinema) => console.log(cinema.name)} // TODO, route to cinema-detail-view when that is ready
    />
  );
}
