import { SignOutButton } from '@/components/auth/sign-out-button/sign-out-button';
import { EmptyState } from '@/components/common/empty-state/empty-state';
import { ErrorState } from '@/components/common/error-state/error-state';
import { LoadingState } from '@/components/common/loading-state/loading-state';
import { SectionHeader } from '@/components/common/section-header/section-header';
import { FilterPanel } from '@/components/home/filter-panel/filter-panel';
import { MovieRow } from '@/components/movie/movie-row/movie-row';
import { useCinemas } from '@/hooks/queries/use-cinemas';
import { useShowtimes } from '@/hooks/queries/use-showtimes';
import { useFilterStore } from '@/stores/use-filter-store';
import { filterShowtimeMovies } from '@/utils/movie/filter-showtime-movies';
import { groupByCinema } from '@/utils/movie/group-by-cinema';
import Ionicons from '@react-native-vector-icons/ionicons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, SectionList, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './home-view.styles';

export function HomeView() {
  const [showFilters, setShowFilters] = useState(false);

  const search = useFilterStore((state) => state.search);
  const setSearch = useFilterStore((state) => state.setSearch);
  const filters = useFilterStore((state) => state.filters);

  const {
    data: movies,
    isPending,
    isError,
    refetch,
    isRefetching,
  } = useShowtimes();
  // Cinema names from /theaters, so they match the Cinemas tab (optional)
  const { data: cinemas } = useCinemas();

  const sections = useMemo(() => {
    if (!movies) return [];
    const names = new Map(
      (cinemas ?? []).map((cinema) => [cinema.id, cinema.name]),
    );
    return groupByCinema(filterShowtimeMovies(movies, search, filters), names);
  }, [movies, cinemas, search, filters]);

  function renderList() {
    if (isPending) return <LoadingState message="Loading today's movies…" />;

    if (isError) {
      return (
        <ErrorState
          message="Could not load today's showtimes"
          onRetry={() => refetch()}
          isRetrying={isRefetching}
        />
      );
    }

    return (
      <SectionList
        contentContainerStyle={{ flexGrow: 1 }}
        sections={sections}
        stickySectionHeadersEnabled={true}
        keyExtractor={(item) => String(item.movie.id)}
        renderSectionHeader={({ section }) => (
          <SectionHeader title={section.title} />
        )}
        renderItem={({ item }) => (
          <MovieRow
            movie={item.movie}
            screenings={item.screenings}
            onPress={() =>
              router.push({
                pathname: '/movies/[id]',
                params: { id: String(item.movie.id) },
              })
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState
            message="No movies match your filters"
            icon="search-outline"
          />
        }
      />
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      {/* ---- Top part: title, search, filters ---- */}
      <View style={styles.top}>
        <View style={styles.headingRow}>
          <Text style={styles.heading}>Today</Text>
          <SignOutButton />
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Ionicons name="search" size={18} color="#777" />
            <TextInput
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
              placeholder="Search movies"
              placeholderTextColor="#777"
            />
          </View>
          <Pressable
            style={styles.filtersButton}
            onPress={() => setShowFilters(!showFilters)}
          >
            <Text style={styles.filtersText}>Filters</Text>
            <Ionicons
              name={showFilters ? 'chevron-up' : 'chevron-down'}
              size={16}
              color="#0B5ED7"
            />
          </Pressable>
        </View>

        {/* Only show the panel when showFilters is true */}
        {showFilters && (
          <FilterPanel onApplied={() => setShowFilters(false)} />
        )}
      </View>

      {/* ---- The list of cinemas and movies ---- */}
      {renderList()}
    </SafeAreaView>
  );
}
