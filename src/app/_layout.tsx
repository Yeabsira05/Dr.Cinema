import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// query client holds the cache
const queryClient = new QueryClient();

export default function RootLayout() {
  // QueryClientProvider wraps the app in the rootlayour so every screen can use it
  return (
    <QueryClientProvider client={queryClient}>
      <Stack />
    </QueryClientProvider>
  );
}
