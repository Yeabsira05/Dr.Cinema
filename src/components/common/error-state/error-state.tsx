import { ActionButton } from '../action-button';
import { EmptyState } from '../empty-state/empty-state';

type ErrorStateProps = {
  message?: string;
  onRetry: () => void;
  isRetrying?: boolean;
};

export function ErrorState({
  message = 'Something went wrong',
  onRetry,
  isRetrying = false,
}: ErrorStateProps) {
  return (
    <EmptyState message={message} icon="cloud-offline-outline">
      <ActionButton
        variant="secondary"
        label={isRetrying ? 'Retrying…' : 'Try again'}
        onPress={onRetry}
        disabled={isRetrying}
      />
    </EmptyState>
  );
}
