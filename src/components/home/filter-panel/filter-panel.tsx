import { Dropdown } from '@/components/common/dropdown/dropdown';
import { useFilterStore } from '@/stores/use-filter-store';
import type { MovieFilters } from '@/types/movie';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import styles from './filter-panel.styles';

// Age rating choices: the label shown, and the rating it filters on.
// These are the ratings kvikmyndir.is uses ("Öllum leyfð" = L).
const AGE_RATING_OPTIONS: { label: string; value: number | null }[] = [
  { label: 'All ratings', value: null },
  { label: 'L', value: 0 },
  { label: '6', value: 6 },
  { label: '12', value: 12 },
  { label: '14', value: 14 },
  { label: '16', value: 16 },
];

const TIME_OPTIONS = [
  '00:00',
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

function ageLabel(value: number | null): string {
  return (
    AGE_RATING_OPTIONS.find((option) => option.value === value)?.label ??
    'All ratings'
  );
}

function ageValue(label: string): number | null {
  return (
    AGE_RATING_OPTIONS.find((option) => option.label === label)?.value ?? null
  );
}

// A number box shows nothing for 0 (= no minimum)
function toInput(value: number): string {
  return value > 0 ? String(value) : '';
}

type FilterPanelProps = {
  // called after "Apply" saved the filters, e.g. to close the panel
  onApplied?: () => void;
};

export function FilterPanel({ onApplied }: FilterPanelProps) {
  const filters = useFilterStore((state) => state.filters);
  const setFilters = useFilterStore((state) => state.setFilters);

  // The boxes start from the filters in use, so reopening shows them
  const [imdbMin, setImdbMin] = useState(toInput(filters.imdbMin));
  const [rtMin, setRtMin] = useState(toInput(filters.rtMin));
  const [from, setFrom] = useState(filters.from);
  const [to, setTo] = useState(filters.to);
  const [ageRating, setAgeRating] = useState(ageLabel(filters.ageRating));

  function handleApply() {
    const next: MovieFilters = {
      imdbMin: Number(imdbMin.replace(',', '.')) || 0, // empty box -> 0
      rtMin: Number(rtMin) || 0,
      from,
      to,
      ageRating: ageValue(ageRating),
    };
    setFilters(next);
    onApplied?.();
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
            options={AGE_RATING_OPTIONS.map((option) => option.label)}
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
