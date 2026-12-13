/*
 * 76-UseMemoReference  ·  Keep the same array between renders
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

  // TODO 76-UseMemoReference: a NEW array on every render → keep the same reference while `category` is unchanged
  const visibleProducts = PRODUCTS.filter((p) => p.category === category);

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
