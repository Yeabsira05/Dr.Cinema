import { ActionButton } from '@/components/common/action-button';
import { EmptyState } from '@/components/common/empty-state/empty-state';
import { ErrorState } from '@/components/common/error-state/error-state';
import { LoadingState } from '@/components/common/loading-state/loading-state';
import { SectionHeader } from '@/components/common/section-header/section-header';
import { ServicePicker } from '@/components/tonight/service-picker/service-picker';
import { StreamingMovieRow } from '@/components/tonight/streaming-movie-row/streaming-movie-row';
import { TonightFilters } from '@/components/tonight/tonight-filters/tonight-filters';
import { useMyServices } from '@/hooks/queries/use-my-services';
import { useProviders } from '@/hooks/queries/use-providers';
import { useSaveServices } from '@/hooks/queries/use-save-services';
import { useStreamingMovies } from '@/hooks/queries/use-streaming-movies';
import { useWatchlist } from '@/hooks/queries/use-watchlist';
import { useTonightFilterStore } from '@/stores/use-tonight-filter-store';
import { filterStreamingMovies } from '@/utils/streaming/filter-streaming-movies';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import styles from './tonight-view.styles';

const NO_SERVICES: string[] = [];

export function TonightView() {
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const providers = useProviders();
  const myServices = useMyServices();
  const saveServices = useSaveServices();

  const myServiceIds = myServices.data ?? NO_SERVICES;
  const streaming = useStreamingMovies(myServiceIds);
  const watchlist = useWatchlist(); // only used for the durations
  const filters = useTonightFilterStore((state) => state.filters);

  const movies = useMemo(() => {
    const durations = new Map(
      // runtime 0 from the API means unknown, not zero minutes
      (watchlist.data ?? []).map((item) => [item.id, item.duration || null]),
    );
    return filterStreamingMovies(streaming.data ?? [], durations, filters);
  }, [streaming.data, watchlist.data, filters]);

  // The setup data (which services exist / which the user has) comes first
  if (providers.isPending || myServices.isPending) {
    return <LoadingState message="Loading your services…" />;
  }

  if (providers.isError || myServices.isError) {
    return (
      <ErrorState
        message="Could not load streaming services"
        onRetry={() => {
          void providers.refetch();
          void myServices.refetch();
        }}
        isRetrying={providers.isRefetching || myServices.isRefetching}
      />
    );
  }

  const hasServices = myServiceIds.length > 0;
  const showPicker = isPickerOpen || !hasServices;
  const myProviders = providers.data.filter((provider) =>
    myServiceIds.includes(provider.id),
  );

  function handleSave(serviceIds: string[]) {
    saveServices.mutate(serviceIds, {
      onSuccess: () => setIsPickerOpen(false),
    });
  }

  function renderEmpty() {
    if (!hasServices) {
      return (
        <EmptyState
          message="Choose your streaming services to see what you can watch tonight"
          icon="tv-outline"
        />
      );
    }
    if (streaming.isPending) {
      return <LoadingState message="Checking your watchlist…" />;
    }
    if (streaming.isError) {
      return (
        <ErrorState
          message="Could not check what's streaming"
          onRetry={() => streaming.refetch()}
          isRetrying={streaming.isRefetching}
        />
      );
    }
    return (
      <EmptyState
        message="Nothing on your watchlist is streaming on your services"
        icon="tv-outline"
      />
    );
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={hasServices ? movies : []}
        keyExtractor={(movie) => String(movie.id)}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <View style={styles.top}>
              {hasServices ? (
                <ActionButton
                  variant="secondary"
                  label={isPickerOpen ? 'Close' : 'Manage my services'}
                  onPress={() => setIsPickerOpen(!isPickerOpen)}
                />
              ) : null}

              {showPicker ? (
                <ServicePicker
                  // re-created when the saved services change, so it starts fresh
                  key={myServiceIds.join(',')}
                  providers={providers.data}
                  selectedIds={myServiceIds}
                  onSave={handleSave}
                  isSaving={saveServices.isPending}
                />
              ) : null}

              {saveServices.isError ? (
                <Text style={styles.saveError} accessibilityRole="alert">
                  Could not save your services. Please try again.
                </Text>
              ) : null}

              {hasServices ? <TonightFilters services={myProviders} /> : null}
            </View>

            {hasServices ? <SectionHeader title="From your watchlist" /> : null}
          </>
        }
        renderItem={({ item }) => (
          <StreamingMovieRow
            movie={item}
            onPress={() =>
              router.push({
                pathname: '/movies/[id]',
                params: { id: String(item.id) },
              })
            }
          />
        )}
        ListEmptyComponent={renderEmpty()}
      />
    </View>
  );
}
