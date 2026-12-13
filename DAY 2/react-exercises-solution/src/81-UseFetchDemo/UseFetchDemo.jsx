/*
 * 81-UseFetchDemo  ·  Write a useFetch hook   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Combine everything from section 9 into a reusable 'useFetch(url)' hook that returns '{ data, loading, error, refetch }'.
 * Concepts: custom hook with fetch, AbortController, status handling, refetch trigger
 *
 * Task:
 *   1. Implement 'useFetch(url)' in 'useFetch.js'.
 *   2. On every 'url' change: set loading, then fetch with an 'AbortController', check 'response.ok', and parse the JSON. Abort in the cleanup and ignore 'AbortError'.
 *   3. Return '{ data, loading, error, refetch }'. 'refetch()' must run the request again for the same URL. Hint: a 'reloadKey' state that you increment and add to the dependencies.
 *   4. If 'url' is 'null', don't fetch at all.
 *
 * Expected result:
 *   - Choosing "users" or "weather" shows "Loading…" briefly, then the item count and the first item.
 *   - "missing file" shows an error message.
 *   - "Refetch" shows "Loading…" again and reloads the data.
 */
import { useState } from 'react';
import { useFetch } from './useFetch.js';
import './UseFetchDemo.css';

const SOURCES = {
  users: '/api/users.json',
  weather: '/api/weather.json',
  'missing file': '/api/this-file-does-not-exist.json',
};

function UseFetchDemo() {
  const [source, setSource] = useState('users');
  const { data, loading, error, refetch } = useFetch(SOURCES[source]);

  return (
    <div className="UseFetchDemo">
      <div className="UseFetchDemo__controls">
        <select value={source} onChange={(event) => setSource(event.target.value)} data-testid="source">
          {Object.keys(SOURCES).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <button type="button" onClick={refetch} data-testid="refetch">
          Refetch
        </button>
        <code>{SOURCES[source]}</code>
      </div>
      <div className="UseFetchDemo__result" data-testid="fetch-result">
        {loading && <p>Loading…</p>}
        {!loading && error && <p className="UseFetchDemo__error">Error: {error}</p>}
        {!loading && !error && Array.isArray(data) && (
          <p>
            Loaded <strong>{data.length}</strong> items. First: <code>{JSON.stringify(data[0])}</code>
          </p>
        )}
      </div>
    </div>
  );
}

export default UseFetchDemo;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The stub never fetches.
 *
 * **Solution:** See `useFetch.js`: three states plus a `reloadKey`; an effect on `[url, reloadKey]` with an AbortController; `refetch` increments the key.
 *
 * **React concepts:** Custom hooks compose `useState` and `useEffect` into a reusable API. Changing a dependency re-runs the effect, and the cleanup aborts the previous request, so race conditions are handled automatically.
 *
 * **Common mistakes:**
 * - Forgetting to reset `error` when loading again.
 * - Leaving `loading` true forever after an abort. That is fine here, because a new request (or unmount) always follows an abort.
 * - `refetch` that calls `fetch` directly, outside the effect lifecycle: no abort, and races are possible.
 * - A missing file in the Vite dev server returns `index.html` (status 200), so `response.json()` fails. That is still an error, as long as the hook catches it.
 *
 * **Alternatives:** `useReducer` for the state machine. Caching responses by URL. A real library (TanStack Query, SWR) in production.
 */
