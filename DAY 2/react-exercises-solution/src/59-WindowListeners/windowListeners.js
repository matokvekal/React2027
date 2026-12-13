/*
 * Thin wrappers around window.addEventListener / removeEventListener that also COUNT
 * the active listeners, so the demo can show leaks. This is a provided helper; you don't need to change it.
 */
import { useSyncExternalStore } from 'react';

let active = 0;
const subscribers = new Set();
const notify = () => subscribers.forEach((fn) => fn());

export function addWindowListener(type, handler) {
  window.addEventListener(type, handler);
  active += 1;
  notify();
}

export function removeWindowListener(type, handler) {
  window.removeEventListener(type, handler);
  active -= 1;
  notify();
}

export function useActiveListenerCount() {
  return useSyncExternalStore(
    (fn) => {
      subscribers.add(fn);
      return () => subscribers.delete(fn);
    },
    () => active,
  );
}
