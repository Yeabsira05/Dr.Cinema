import { Dropdown } from '@/components/common/dropdown/dropdown';
import type { MovieFilters } from '@/types/movie';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import styles from './filter-panel.styles';

// the choices shown in the dropdowns
const AGE_RATING_OPTIONS = ['All ratings', 'L', '7', '12', '16', '18'];
const TIME_OPTIONS = [
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
  '23:00',
  '23:59',
];

// what the filters are before the user changes anything (= show everything)
export const DEFAULT_FILTERS: MovieFilters = {
  imdbMin: 0,
  rtMin: 0,
  from: '12:00',
  to: '23:59',
  ageRating: 'All ratings',
};

type FilterPanelProps = {
  // called when "Apply" is pressed
  onApply: (filters: MovieFilters) => void;
};

export function FilterPanel({ onApply }: FilterPanelProps) {
  // every box in the panel remembers its own value
  const [imdbMin, setImdbMin] = useState('');
  const [rtMin, setRtMin] = useState('');
  const [from, setFrom] = useState(DEFAULT_FILTERS.from);
  const [to, setTo] = useState(DEFAULT_FILTERS.to);
  const [ageRating, setAgeRating] = useState(DEFAULT_FILTERS.ageRating);

  function handleApply() {
    onApply({
      imdbMin: Number(imdbMin) || 0, // text -> number (empty box -> 0)
      rtMin: Number(rtMin) || 0,
      from,
      to,
      ageRating,
    });
  }

  return (
    <View style={styles.panel}>
      <View style={styles.row}>
        <View style={styles.field}>
          <Text style={styles.label}>IMDb min</Text>
          <TextInput
            style={styles.input}
            value={imdbMin}
            onChangeText={setImdbMin}
            placeholder="7.0"
            keyboardType="decimal-pad"
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>RT min</Text>
          <TextInput
            style={styles.input}
            value={rtMin}
            onChangeText={setRtMin}
            placeholder="60 %"
            keyboardType="number-pad"
          />
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.field}>
          <Text style={styles.label}>From</Text>
          <Dropdown value={from} options={TIME_OPTIONS} onChange={setFrom} />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>To</Text>
          <Dropdown value={to} options={TIME_OPTIONS} onChange={setTo} />
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.field}>
          <Text style={styles.label}>Age rating</Text>
          <Dropdown
            value={ageRating}
            options={AGE_RATING_OPTIONS}
            onChange={setAgeRating}
          />
        </View>
        <Pressable style={styles.applyButton} onPress={handleApply}>
          <Text style={styles.applyText}>Apply</Text>
        </Pressable>
      </View>
    </View>
  );
}
