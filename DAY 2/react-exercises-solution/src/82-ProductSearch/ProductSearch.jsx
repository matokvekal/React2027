/*
 * 82-ProductSearch  ·  Build a product search page   ✅ SOLUTION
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
import { memo, useEffect, useMemo, useState } from 'react';
import { searchProducts } from '../_shared/fakeApi.js';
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
  const debouncedQuery = useDebounce(query.trim(), 400);
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!debouncedQuery) {
      setStatus('idle');
      setResults([]);
      return;
    }
    const controller = new AbortController();
    setStatus('loading');
    setError(null);
    searchProducts(debouncedQuery, { signal: controller.signal })
      .then((data) => {
        setResults(data);
        setStatus('success');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setStatus('error');
      });
    return () => controller.abort();
  }, [debouncedQuery]);

  const visible = useMemo(() => {
    let list = [...results]; // a copy: never sort the state array itself
    if (inStockOnly) list = list.filter((p) => p.inStock);
    const compare = SORTS[sortBy].compare;
    if (compare) list.sort(compare);
    return list;
  }, [results, inStockOnly, sortBy]);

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
        {status === 'idle' && <p className={styles.muted}>Type to search.</p>}
        {status === 'loading' && <p className={styles.muted}>Searching…</p>}
        {status === 'error' && <p className={styles.error}>{error}</p>}
        {status === 'success' && visible.length === 0 && <p className={styles.muted}>No products match.</p>}
        {status === 'success' && visible.length > 0 && (
          <>
            <p className={styles.muted} data-testid="result-count">
              {visible.length} results
            </p>
            <ul className={styles.grid}>
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

const ProductCard = memo(function ProductCard({ product }) {
  return (
    <li className={`${styles.card} ${product.inStock ? '' : styles.outOfStock}`} data-testid="product-card">
      <div className={styles.name}>{product.name}</div>
      <div className={styles.meta}>
        {product.category} · ★ {product.rating}
      </div>
      <div className={styles.price}>${product.price}</div>
      {!product.inStock && <span className={styles.badge}>Sold out</span>}
    </li>
  );
});


export default ProductSearch;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** A UI skeleton without behavior. This exercise combines sections 2, 4, 5, 8, 9, 11 and 12.
 *
 * **Solution highlights:**
 * - `useDebounce(query, 400)` (state + effect + clearTimeout cleanup)
 * - A fetch effect on `[debouncedQuery]` with an `AbortController`, setting `status` and `results`, and ignoring `AbortError`
 * - `useMemo` for filter + sort over a **copy** (`[...results].sort` / `filter`)
 * - `memo(ProductCard)` and the CSS Module classes combined with a template literal (as in 06-StatusList)
 *
 * **React concepts:** Separate network state (`results`) from view state (sort and filter), so the view state never refetches. A single `status` instead of several booleans.
 *
 * **Common mistakes:**
 * - Refetching when the sort changes: put only the query in the fetch effect.
 * - `results.sort()` mutates the state array.
 * - Showing "No products match" while still loading.
 * - Forgetting to reset to idle when the query is cleared.
 *
 * **Alternatives:** `useReducer` for the request state. Server-side sorting (pass the sort as a query parameter, and then it *should* refetch). TanStack Query.
 */
