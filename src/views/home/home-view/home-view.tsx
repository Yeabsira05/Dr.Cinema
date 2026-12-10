import { EmptyState } from '@/components/common/empty-state/empty-state';
import { SectionHeader } from '@/components/common/section-header/section-header';
import {
  DEFAULT_FILTERS,
  FilterPanel,
} from '@/components/home/filter-panel/filter-panel';
import { MovieRow } from '@/components/movie/movie-row/movie-row';
import { MOCK_MOVIES, MOCK_SHOWINGS } from '@/mocks/movies.mock';
import type { Movie, MovieFilters } from '@/types/movie';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useState } from 'react';
import { Pressable, SectionList, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './home-view.styles';
import { router } from 'expo-router';

// the list is made of "sections": one per cinema, each with a list of movies
type Item = { movie: Movie; times: string[] };
type Section = { title: string; data: Item[] };

// this takes all the showings and groups them by cinema
function buildSections(search: string, filters: MovieFilters): Section[] {
  const sections: Section[] = [];

  for (const showing of MOCK_SHOWINGS) {
    // finds the movie this showing is for
    const movie = MOCK_MOVIES.find((m) => m.id === showing.movieId);
    if (!movie) continue; // skip and go to next

    if (!movie.title.toLowerCase().includes(search.toLowerCase())) continue;

    if (movie.imdb < filters.imdbMin) continue;
    if (movie.rottenTomatoes < filters.rtMin) continue;
    if (filters.ageRating !== 'All ratings' && movie.ageRating !== filters.ageRating) continue; 

    const times = showing.times.filter((t) => t >= filters.from && t <= filters.to);
    if (times.length === 0) continue;


    // puts the movie in its cinema's section, creates the section if it's new
    let section = sections.find((s) => s.title === showing.cinema);
    if (!section) {
      section = { title: showing.cinema, data: [] };
      sections.push(section);
    }
    section.data.push({ movie, times });
  }

  return sections;
}

export function HomeView() {
  // "State": values the screen remembers, which re-draw the screen when changed
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const sections = buildSections(search, filters);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      {/* ---- Top part: title, search, filters ---- */}
      <View style={styles.top}>
        <Text style={styles.heading}>Today</Text>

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
          <FilterPanel
            onApply={(newFilters) => {
              setFilters(newFilters);
              setShowFilters(false);
            }}
          />
        )}
      </View>

      {/* ---- The list of cinemas and movies ---- */}
      <SectionList
        contentContainerStyle={{ flexGrow: 1 }}
        sections={sections}
        stickySectionHeadersEnabled={true}
        keyExtractor={(item, index) => `${item.movie.id}-${index}`}
        renderSectionHeader={({ section }) => (
          <SectionHeader title={section.title} />
        )}
        renderItem={({ item }) => (
          <MovieRow
            movie={item.movie}
            times={item.times}
            onPress={() =>
              router.push({
                pathname: '/movies/[id]',
                params: { id: String(item.movie.id) },
              })
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState message="No movies match your filters" />
        }
      />
    </SafeAreaView>
  );
  //<Text style={styles.empty}>No movies match.</Text>}
}
