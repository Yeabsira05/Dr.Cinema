import { CinemaCard } from '@/components/cinema/cinema-card/cinema-card';
import { EmptyState } from '@/components/common/empty-state/empty-state';
import { SectionHeader } from '@/components/common/section-header/section-header';
import type { Cinema } from '@/types/cinema';
import { groupByFirstLetter } from '@/utils/common/group-by-first-letter';
import { SectionList } from 'react-native';

type CinemaListProps = {
  cinemas: Cinema[];
  onPress: (cinema: Cinema) => void;
};

export function CinemaList({ cinemas, onPress }: CinemaListProps) {
  const sections = groupByFirstLetter(cinemas, (cinema) => cinema.name);

  return (
    <SectionList
      sections={sections}
      ListEmptyComponent={
        <EmptyState message="Seems that there are no cinemas" />
      }
      stickySectionHeadersEnabled={true} // Makes sectionheaders stick on top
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
