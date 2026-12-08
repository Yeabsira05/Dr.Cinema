import { Cinema } from '@/types/cinema';
import { SectionList, Text, View } from 'react-native';

type CinemaListProps = {
  cinemas: Cinema[];
};

export function CinemaList({ cinemas }: CinemaListProps) {
  const sections = [...cinemas].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <SectionList
      sections={sections}
      keyExtractor={(item) => item.id}
      renderItem={(item) => (
        <View>
          <Text>item.name</Text>
        </View>
      )}
      renderSectionHeader={({ section: { name } }) => <Text>test</Text>}
    />
  );
}
