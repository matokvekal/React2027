/*
 * A fake chat server: a provided helper, you don't need to change it.
 * createConnection(roomId, user) returns { connect(), disconnect() }.
 * useConnectionLog() lets a component display the server log.
 */
import { useSyncExternalStore } from 'react';

let snapshot = { log: [], active: 0 };
const listeners = new Set();

function update(line, delta) {
  snapshot = { log: [...snapshot.log.slice(-7), line], active: snapshot.active + delta };
  listeners.forEach((listener) => listener());
}

export function createConnection(roomId, user) {
  return {
    connect() {
      update(`✅ "${user}" connected to #${roomId}`, +1);
    },
    disconnect() {
      update(`❌ "${user}" disconnected from #${roomId}`, -1);
    },
  };
}

export function clearLog() {
  snapshot = { log: [], active: snapshot.active };
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useConnectionLog() {
  return useSyncExternalStore(subscribe, () => snapshot);
}
