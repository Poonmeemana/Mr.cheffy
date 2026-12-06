import { QueryClient } from "@tanstack/react-query";

// Retry only when the server is unreachable (status 0) or has a server error
// (5xx) — e.g. a free Render server waking up. Never retry 4xx errors.
function shouldRetry(failureCount, error) {
  const retryable = error.status === 0 || error.status >= 500;
  return retryable && failureCount < 2;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000, // treat data as fresh for 30 seconds
      refetchOnWindowFocus: false,
      retry: shouldRetry,
    },
    mutations: {
      retry: false,
    },
  },
});
