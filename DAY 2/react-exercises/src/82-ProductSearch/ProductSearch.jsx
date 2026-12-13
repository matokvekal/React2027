/*
 * 82-ProductSearch  ·  Build a product search page
 * ------------------------------------------------------------------
 * What we learn: Build a realistic search page that combines debounce, cancellable requests, explicit UI states, derived sorting and filtering, and scoped styles.
 * Concepts: debounce, AbortController, request states, useMemo, React.memo, CSS Modules
 *
 * Task:
 *   1. Debounce the query by 400 ms (write a small 'useDebounce' hook in this file).
 *   2. When the debounced query is not empty, call 'searchProducts(query, { signal })' from 'src/api/fakeApi.js'. Abort the previous request in the cleanup.
 *   3. Track the status: idle (empty query) → "Type to search", loading → "Searching…", error → the message, success with 0 results → "No products match", success → the results.
 *   4. Derive the visible list with 'useMemo': apply "In stock only", then sort by the selected option (relevance = API order, price ↑, price ↓, rating). Never mutate the response array.
 *   5. Render each product with a memoized 'ProductCard'. Out-of-stock cards get the 'styles.outOfStock' class (combined with 'styles.card').
 *   6. Show "N results" for the visible list.
 *
 * Expected result:
 *   - Typing "monitor" shows "Searching…" once after you stop typing, then 6 cards.
 *   - Sorting and the in-stock filter apply instantly, with no new request.
 *   - Out-of-stock cards are faded and show a "Sold out" badge.
 */
import { useState } from 'react';
import styles from './ProductSearch.module.css';

const SORTS = {
  relevance: { label: 'Relevance', compare: null },
  priceAsc: { label: 'Price ↑', compare: (a, b) => a.price - b.price },
  priceDesc: { label: 'Price ↓', compare: (a, b) => b.price - a.price },
  rating: { label: 'Rating', compare: (a, b) => b.rating - a.rating },
};

function ProductSearch() {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [inStockOnly, setInStockOnly] = useState(false);
  // TODO 82-ProductSearch:
  //  1. debouncedQuery = useDebounce(query, 400)   (write the hook above)
  //  2. fetch effect with AbortController → results + status ('idle' | 'loading' | 'error' | 'success') + error
  //  3. visible = useMemo(filter in-stock + sort a COPY)
  //  4. render the states and a memoized <ProductCard /> per product (styles.card + styles.outOfStock)

  return (
    <div className={styles.root}>
      <div className={styles.toolbar}>
        <input
          className={styles.search}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products…"
          data-testid="search"
        />
        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} data-testid="sort">
          {Object.entries(SORTS).map(([key, sort]) => (
            <option key={key} value={key}>
              {sort.label}
            </option>
          ))}
        </select>
        <label>
          <input type="checkbox" checked={inStockOnly} onChange={(event) => setInStockOnly(event.target.checked)} /> In
          stock only
        </label>
      </div>

      <div className={styles.results} data-testid="search-results">
        <p className={styles.muted}>Results will appear here.</p>
      </div>
    </div>
  );
}

export default ProductSearch;
