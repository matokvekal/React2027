import { useEffect, useState } from 'react';

/**
 * useDebounce(value, delay = 500) → the value, but only after it stopped changing for `delay` ms.
 */
export function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timeoutId);
  }, [value, delay]);

  return debounced;
}
