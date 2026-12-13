/*
 * 70-DebounceSearch  ·  Search only after the user stops typing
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

  // TODO 70-DebounceSearch: debounce — wait 500 ms after the last keystroke before calling runSearch
  const handleChange = (event) => {
    const value = event.target.value;
    setQuery(value);
    runSearch(value);
  };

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
