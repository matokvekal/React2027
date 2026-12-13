import { useState } from 'react';

/**
 * useLocalStorage(key, initialValue) → [value, setValue], persisted in localStorage as JSON.
 */
export function useLocalStorage(key, initialValue) {
  // TODO 80-LocalStorageDemo: read localStorage ONCE (lazy initializer, safe JSON.parse), write back in an effect
  return useState(initialValue);
}
