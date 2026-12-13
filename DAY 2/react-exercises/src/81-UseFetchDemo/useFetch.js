
/**
 * useFetch(url) → { data, loading, error, refetch }
 * - aborts the previous request when url changes or the component unmounts
 * - url === null → no request
 */
export function useFetch(url) {
  // TODO 81-UseFetchDemo: implement data / loading / error state, fetch with AbortController, and refetch()
  return { data: null, loading: false, error: null, refetch: () => {} };
}
