import { useState } from 'react';

/**
 * useToggle(initial = false) → [value, toggle]
 */
export function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => setValue((v) => !v);
  return [value, toggle];
}
