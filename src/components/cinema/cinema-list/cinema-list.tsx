import { SectionHeader } from '@/components/common/section-header/section-header';
import type { Cinema } from '@/types/cinema';
import { groupByFirstLetter } from '@/utils/common/group-by-first-letter';
import { SectionList } from 'react-native';
import { CinemaCard } from '../cinema-card/cinema-card';

type CinemaListProps = {
  cinemas: Cinema[];
  onPress: (cinema: Cinema) => void;
};

export function CinemaList({ cinemas, onPress }: CinemaListProps) {
  const sections = groupByFirstLetter(cinemas, (cinema) => cinema.name);

  return (
    <SectionList
      sections={sections}
      stickySectionHeadersEnabled // Makes sectionheaders stick on top on iOS
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <CinemaCard cinema={item} onPress={() => onPress(item)} />
      )}
      renderSectionHeader={({ section }) => (
        <SectionHeader title={section.title} />
      )}
    />
  );
}
