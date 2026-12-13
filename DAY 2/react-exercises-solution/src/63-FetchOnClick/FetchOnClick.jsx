/*
 * 63-FetchOnClick  ·  Load the products when the button is clicked   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Load data from an API when the user clicks a button (not on mount), with a loading state.
 * Concepts: fetch, async / await, loading state, side effects in event handlers
 *
 * Task:
 *   1. Create a 'products' state ('[]') and a 'loading' state ('false').
 *   2. Write an 'async' click handler: set loading, 'await fetch(URL)', 'await response.json()', save the products, stop loading.
 *   3. While loading, disable the button and show "Loading…". Render the products as a list: name and price.
 *
 * Expected result:
 *   - Clicking "Load products" shows "Loading…" for a moment, then the list of products.
 */
import { useState } from 'react';
import './FetchOnClick.css';

const URL = '/api/products.json';

function FetchOnClick() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadProducts = async () => {
    setLoading(true);
    const response = await fetch(URL);
    const data = await response.json();
    setProducts(data);
    setLoading(false);
  };

  return (
    <div className="FetchOnClick">
      <button onClick={loadProducts} disabled={loading}>
        {loading ? 'Loading…' : 'Load products'}
      </button>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} <b>${p.price}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FetchOnClick;

/*
 * ===== TEACHER NOTES =====
 * **Solution:** an `async` click handler: `setLoading(true)` → `await fetch(url)` → `await response.json()` → `setProducts(data)` → `setLoading(false)`.
 *
 * **Compare with 62-Users:** there the data is loaded when the component mounts (`useEffect`). Here it is loaded on a user action,
 * so no effect is needed: event handlers may do side effects.
 *
 * **Common mistakes:** forgetting `await response.json()`; forgetting to check `response.ok` (fetch does not throw on 404/500).
 */
