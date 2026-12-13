/*
 * 57-EffectLoops  ·  Stop the two useEffect infinite loops
 * ------------------------------------------------------------------
 * What we learn: Find and fix the two classic 'useEffect' infinite loops: a missing dependency array, and an object dependency that is new on every render.
 * Concepts: effect + setState loops, object dependencies, referential equality, primitive dependencies
 *
 * Task:
 *   1. The component is not mounted until you tick "Run the code". When it loops, a safety guard throws, the box shows the error, and the ↺ button (top of the box) recovers.
 *   2. Bug 1: the "last updated" effect has no dependency array and sets state. Each set causes a render, which runs the effect again, forever. Make it run only when the filters change.
 *   3. Bug 2: the "results" effect depends on 'filters', an object created on every render. '{} !== {}', so the effect runs after every render, sets new results, and the loop repeats. Depend on the primitive values instead.
 *
 * Expected result:
 *   - With "Run the code" ticked, the component shows the filtered products and a "last updated" time.
 *   - Moving the price slider or ticking "In stock only" updates the results once. Nothing loops.
 */
import { useEffect, useState } from 'react';
import { loopGuard } from './loopGuard.js';
import './EffectLoops.css';

const PRODUCTS = [
  { id: 1, name: 'Wireless Mouse', price: 79, inStock: true },
  { id: 2, name: 'Mechanical Keyboard', price: 149, inStock: false },
  { id: 3, name: '4K Monitor 27', price: 499, inStock: true },
  { id: 4, name: 'Laptop Stand', price: 59, inStock: true },
  { id: 5, name: 'Studio Monitor', price: 229, inStock: false },
];

function FilteredProducts() {
  const [maxPrice, setMaxPrice] = useState(500);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [results, setResults] = useState([]);
  const [updatedAt, setUpdatedAt] = useState(null);

  const filters = { maxPrice, inStockOnly };

  // TODO 57-EffectLoops (bug 2): `filters` is a NEW object on every render
  useEffect(() => {
    loopGuard('57-EffectLoops results');
    // imagine this is a request to the server
    setResults(PRODUCTS.filter((p) => p.price <= filters.maxPrice && (!filters.inStockOnly || p.inStock)));
  }, [filters]);

  // TODO 57-EffectLoops (bug 1): no dependency array + setState = infinite loop
  useEffect(() => {
    loopGuard('57-EffectLoops updatedAt');
    setUpdatedAt(new Date().toLocaleTimeString());
  });

  return (
    <div className="EffectLoops__panel">
      <label>
        Max price: ${maxPrice}{' '}
        <input type="range" min="0" max="600" step="10" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
      </label>
      <label>
        <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} /> In stock only
      </label>
      <ul data-testid="results">
        {results.map((p) => (
          <li key={p.id}>
            {p.name} — ${p.price}
          </li>
        ))}
      </ul>
      <small>Last updated: {updatedAt}</small>
    </div>
  );
}

function EffectLoops() {
  const [run, setRun] = useState(false);
  return (
    <div className="EffectLoops">
      <label className="EffectLoops__toggle">
        <input type="checkbox" checked={run} onChange={(event) => setRun(event.target.checked)} data-testid="run" /> Run the
        code
      </label>
      {run ? <FilteredProducts /> : <p className="EffectLoops__idle">Not running. Tick the box to mount the component.</p>}
    </div>
  );
}

export default EffectLoops;
