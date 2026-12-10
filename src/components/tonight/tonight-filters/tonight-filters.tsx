import { Dropdown } from '@/components/common/dropdown/dropdown';
import { useTonightFilterStore } from '@/stores/use-tonight-filter-store';
import type { Provider } from '@/types/streaming';
import { Text, View } from 'react-native';
import styles from './tonight-filters.styles';

const ALL_SERVICES = 'All services';

const DURATION_OPTIONS: { label: string; value: number | null }[] = [
  { label: 'Any length', value: null },
  { label: '≤ 90 min', value: 90 },
  { label: '≤ 120 min', value: 120 },
  { label: '≤ 150 min', value: 150 },
];

type TonightFiltersProps = {
  services: Provider[]; // only the user's own services
};

// Service and max-duration filters for the Tonight list
export function TonightFilters({ services }: TonightFiltersProps) {
  const filters = useTonightFilterStore((state) => state.filters);
  const setServiceId = useTonightFilterStore((state) => state.setServiceId);
  const setMaxDuration = useTonightFilterStore(
    (state) => state.setMaxDuration,
  );

  const serviceLabel =
    services.find((service) => service.id === filters.serviceId)?.name ??
    ALL_SERVICES;
  const durationLabel =
    DURATION_OPTIONS.find((option) => option.value === filters.maxDuration)
      ?.label ?? DURATION_OPTIONS[0].label;

  return (
    <View style={styles.row}>
      <View style={styles.field}>
        <Text style={styles.label}>Filter service</Text>
        <Dropdown
          value={serviceLabel}
          options={[ALL_SERVICES, ...services.map((service) => service.name)]}
          onChange={(name) =>
            setServiceId(
              services.find((service) => service.name === name)?.id ?? null,
            )
          }
        />
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>Max duration</Text>
        <Dropdown
          value={durationLabel}
          options={DURATION_OPTIONS.map((option) => option.label)}
          onChange={(label) =>
            setMaxDuration(
              DURATION_OPTIONS.find((option) => option.label === label)
                ?.value ?? null,
            )
          }
        />
      </View>
    </View>
  );
}
