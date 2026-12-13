/*
 * 71-DebounceEffect  ·  Debounce the search with useEffect   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Debounce declaratively: derive a 'debouncedQuery' state that only changes 500 ms after 'query' stops changing, using an effect whose cleanup cancels the timer.
 * Concepts: debounced value, useEffect cleanup cancels the timer, AbortController, two-stage state
 *
 * Task:
 *   1. The fetch effect (already written, with AbortController) runs whenever 'debouncedQuery' changes. Right now 'debouncedQuery' is just 'query', so every keystroke sends a request (see "Requests sent").
 *   2. Turn 'debouncedQuery' into a state.
 *   3. Add a 'useEffect' with '[query]' that starts 'setTimeout(() => setDebouncedQuery(query), 500)' and returns '() => clearTimeout(id)'.
 *   4. Explain to your neighbour: why does the cleanup make this a debounce?
 *
 * Expected result:
 *   - Typing "laptop" quickly sends 1 request.
 *   - "Debounced value" lags behind the input by about half a second.
 *   - Results appear for the final text.
 */
import { useEffect, useState } from 'react';
import { searchProducts } from '../_shared/fakeApi.js';
import './DebounceEffect.css';

function DebounceEffect() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(timeoutId);
  }, [query]);
  const [results, setResults] = useState([]);
  const [requests, setRequests] = useState(0);

  // Provided: fetch results whenever the DEBOUNCED query changes (aborting the previous request).
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      return;
    }
    const controller = new AbortController();
    setRequests((n) => n + 1);
    searchProducts(debouncedQuery, { signal: controller.signal })
      .then(setResults)
      .catch((error) => {
        if (error.name !== 'AbortError') console.error(error);
      });
    return () => controller.abort();
  }, [debouncedQuery]);

  return (
    <div className="DebounceEffect">
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search products… (try: laptop)"
        data-testid="search"
      />
      <div className="DebounceEffect__info">
        <span>
          Debounced value: <code data-testid="debounced">{debouncedQuery || '—'}</code>
        </span>
        <span>
          Requests sent: <strong data-testid="requests">{requests}</strong>
        </span>
      </div>
      <ul data-testid="results">
        {results.map((product) => (
          <li key={product.id}>
            {product.name} — ${product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DebounceEffect;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The fetch effect depends on the raw input value, so it fires on every keystroke.
 *
 * **Solution:**
 * ```
 * const [debouncedQuery, setDebouncedQuery] = useState('');
 * useEffect(() => {
 *   const id = setTimeout(() => setDebouncedQuery(query), 500);
 *   return () => clearTimeout(id);
 * }, [query]);
 * ```
 * Each keystroke changes `query`. React runs the **previous** effect's cleanup (cancelling its timer) before starting a new one. Only a pause of 500 ms lets a timer finish.
 *
 * **React concepts:** The effect cleanup runs before the next effect, so the cleanup *is* the debounce. Two-stage state: the instant `query` for the input, and the delayed `debouncedQuery` for expensive work. AbortController in the fetch effect cancels requests that are already in flight.
 *
 * **Common mistakes:**
 * - Forgetting `return () => clearTimeout(id)`: every keystroke still fires, just 500 ms later.
 * - Putting `setTimeout` in the fetch effect *and* keeping `[query]` as its dependency, which mixes two concerns.
 * - Initialising `debouncedQuery` with something else than `query`'s initial value.
 *
 * **Alternatives:** Extract a `useDebounce(value, delay)` hook (79-DebounceHookDemo). The handler-based version (70-DebounceSearch). `useDeferredValue` for render priority (not for the network).
 */
