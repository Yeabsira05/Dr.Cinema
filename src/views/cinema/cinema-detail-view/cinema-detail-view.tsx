import { CinemaInfoCard } from '@/components/cinema/cinema-info-card/cinema-info-card';
import { EmptyState } from '@/components/common/empty-state/empty-state';
import { ErrorState } from '@/components/common/error-state/error-state';
import { LoadingState } from '@/components/common/loading-state/loading-state';
import { useCinema } from '@/hooks/queries/useCinemas';

type CinemaDetailViewProps = {
  cinemaId: number;
};

export function CinemaDetailView({ cinemaId }: CinemaDetailViewProps) {
  const {
    data: cinema,
    isPending,
    isError,
    refetch,
    isRefetching,
  } = useCinema(cinemaId);

  if (isPending) return <LoadingState message="Loading please wait" />;

  if (isError)
    return (
      <ErrorState
        message="Failed to get the cinema"
        onRetry={refetch}
        isRetrying={isRefetching}
      />
    );
  if (!cinema) return <EmptyState message="Cinema not found" />;

  return <CinemaInfoCard cinema={cinema} />;
  //Sectionheader
  //movies list
}
