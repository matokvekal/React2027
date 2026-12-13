/*
 * 76-UseMemoReference  ·  Keep the same array between renders   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Use 'useMemo' not for speed but to keep the same array reference between renders, so memoized children and effects don't re-run.
 * Concepts: useMemo for stable references, memo children, effect dependencies on arrays
 *
 * Task:
 *   1. 'visibleProducts = products.filter(...)' creates a new array on every render, even when the category hasn't changed.
 *   2. Type in "Note". 'ProductGrid' (already in 'memo') re-renders anyway, and the "analytics" effect that depends on 'visibleProducts' logs "list changed" on every keystroke.
 *   3. Wrap the filtering in 'useMemo' with '[category]', so the reference only changes when the category changes.
 *
 * Expected result:
 *   - Typing a note logs neither '[76-UseMemoReference] ProductGrid render' nor '[76-UseMemoReference] analytics: list changed'.
 *   - Changing the category logs both, once.
 */
import { memo, useEffect, useState } from 'react';
import { useMemo } from 'react';
import './UseMemoReference.css';

const PRODUCTS = [
  { id: 1, name: 'UltraBook 13', category: 'Laptops' },
  { id: 2, name: 'ProBook 15', category: 'Laptops' },
  { id: 3, name: 'Pixel Pro', category: 'Phones' },
  { id: 4, name: 'Galaxy Mini', category: 'Phones' },
  { id: 5, name: 'Wireless Earbuds', category: 'Audio' },
];

const ProductGrid = memo(function ProductGrid({ products }) {
  console.log('[76-UseMemoReference] ProductGrid render');
  return (
    <ul className="UseMemoReference__grid">
      {products.map((p) => (
        <li key={p.id}>{p.name}</li>
      ))}
    </ul>
  );
});
function UseMemoReference() {
  const [category, setCategory] = useState('Laptops');
  const [note, setNote] = useState('');

  const visibleProducts = useMemo(() => PRODUCTS.filter((p) => p.category === category), [category]);

  useEffect(() => {
    console.log('[76-UseMemoReference] analytics: list changed →', visibleProducts.length, 'items');
  }, [visibleProducts]);

  return (
    <div className="UseMemoReference">
      <div className="UseMemoReference__controls">
        <select value={category} onChange={(event) => setCategory(event.target.value)} data-testid="category">
          <option>Laptops</option>
          <option>Phones</option>
          <option>Audio</option>
        </select>
        <label>
          Note: <input value={note} onChange={(event) => setNote(event.target.value)} data-testid="note" />
        </label>
      </div>
      <ProductGrid products={visibleProducts} />
    </div>
  );
}

export default UseMemoReference;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** `filter` returns a new array every time. A memoized child sees a "new" prop, and an effect with `[visibleProducts]` sees a "changed" dependency, on every render.
 *
 * **Solution:** `const visibleProducts = useMemo(() => PRODUCTS.filter((p) => p.category === category), [category]);`
 *
 * **React concepts:** Referential equality: `[] !== []`. `useMemo` can preserve object and array identity, which makes `memo` and effect dependencies effective. This is the second legitimate use of `useMemo`, besides expensive calculations.
 *
 * **Common mistakes:**
 * - `useMemo` with the wrong dependencies, such as `[PRODUCTS]` only, which never updates.
 * - Depending on `visibleProducts.length` in the effect: it works by accident, and misses content changes.
 * - Memoizing in the child instead of where the value is created.
 *
 * **Alternatives:** Pass `category` (a primitive) to the child and filter inside it. Derive the value in the child. Colocate the note state.
 */
