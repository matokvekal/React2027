import { useState } from 'react';

/**
 * useCounter(initial = 0, step = 1) → { count, increment, decrement, reset }
 */
export function useCounter(initial = 0, step = 1) {
  const [count, setCount] = useState(initial);
  return {
    count,
    increment: () => setCount((c) => c + step),
    decrement: () => setCount((c) => c - step),
    reset: () => setCount(initial),
  };
}
