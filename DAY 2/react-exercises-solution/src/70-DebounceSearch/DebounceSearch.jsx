/*
 * 70-DebounceSearch  ·  Search only after the user stops typing   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Stop sending one API request per keystroke. Wait until the user pauses typing (debounce) by resetting a timer on every change.
 * Concepts: debounce, setTimeout / clearTimeout, timer id in useRef, cleanup on unmount
 *
 * Task:
 *   1. Type "monitor" quickly. "API calls" goes up by 7, one per keystroke, because 'handleChange' calls 'runSearch' immediately.
 *   2. Debounce it: on every change, 'clearTimeout' the previous timer and start a new 'setTimeout(() => runSearch(value), 500)'.
 *   3. Keep the timer id in a ref (why not in a plain variable? See 69-RefValues).
 *   4. The input itself must stay responsive: update 'query' immediately; only the search is delayed.
 *   5. Clear the pending timer when the component unmounts (an effect cleanup).
 *
 * Expected result:
 *   - Typing "monitor" quickly results in 1 API call, about 500 ms after you stop typing.
 *   - The results list shows the products that match.
 */
import { useRef, useState } from 'react';
import { useEffect } from 'react';
import { searchProducts } from '../_shared/fakeApi.js';
import './DebounceSearch.css';
function DebounceSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [calls, setCalls] = useState(0);
  const latestRequest = useRef(0);

  const runSearch = async (value) => {
    if (!value.trim()) {
      setResults([]);
      return;
    }
    setCalls((c) => c + 1);
    const requestId = ++latestRequest.current;
    const data = await searchProducts(value);
    if (requestId === latestRequest.current) setResults(data);
  };

  const timeoutRef = useRef(null);

  const handleChange = (event) => {
    const value = event.target.value;
    setQuery(value);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => runSearch(value), 500);
  };

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <div className="DebounceSearch">
      <input value={query} onChange={handleChange} placeholder="Search products… (try: monitor)" data-testid="search" />
      <div className="DebounceSearch__calls">
        API calls: <strong data-testid="calls">{calls}</strong>
      </div>
      <ul data-testid="results">
        {results.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default DebounceSearch;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** Every keystroke calls the API. Typing a 7-letter word fires 7 requests: wasted load, plus flickering results.
 *
 * **Solution:**
 * ```
 * const timeoutRef = useRef(null);
 * const handleChange = (e) => {
 *   const value = e.target.value;
 *   setQuery(value);
 *   clearTimeout(timeoutRef.current);
 *   timeoutRef.current = setTimeout(() => runSearch(value), 500);
 * };
 * useEffect(() => () => clearTimeout(timeoutRef.current), []);
 * ```
 *
 * **React concepts:** Refs hold the timer id across renders. The input stays controlled and instant; only the expensive work is delayed. The cleanup on unmount prevents a late call.
 *
 * **Common mistakes:**
 * - `let timer` inside the component: it is reset on each render, so nothing is cancelled.
 * - Debouncing `setQuery` itself, which makes the input feel laggy or lose characters.
 * - Reading `query` state inside the timeout instead of the `value` argument: a stale closure.
 * - Forgetting the unmount cleanup.
 *
 * **Alternatives:** The effect-based debounce (71-DebounceEffect), a `useDebounce` hook (79-DebounceHookDemo), or `lodash.debounce` with `useMemo` or a ref. `useDeferredValue` reduces render cost, but not network requests.
 */
