/*
 * 73-MemoChild  ·  Skip the useless re-render with React.memo   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Measure an unnecessary re-render of an expensive child, then skip it with 'React.memo' when its props haven't changed.
 * Concepts: React.memo, shallow prop comparison, measuring before optimizing
 *
 * Task:
 *   1. Type in the "Note" input. Typing feels laggy: each keystroke re-renders 'ProductTable', which is artificially slow (about 40 ms). The console logs '[73-MemoChild] ProductTable render' for every key.
 *   2. The table's only prop, 'products', never changes. Wrap 'ProductTable' in 'memo(...)'.
 *   3. Measure again. How many table renders does typing cause now? And what happens when you click "Add product"?
 *
 * Expected result:
 *   - Typing in the note no longer logs 'ProductTable render', and the input feels instant.
 *   - "Add product" still re-renders the table, because its 'products' prop changed.
 */
import { useState } from 'react';
import { memo } from 'react';
import './MemoChild.css';

function slowDown(ms) {
  const start = performance.now();
  while (performance.now() - start < ms) {
    // artificially expensive render
  }
}

const ProductTable = memo(function ProductTable({ products }) {
  console.log('[73-MemoChild] ProductTable render');
  slowDown(40);
  return (
    <ul className="MemoChild__table">
      {products.map((p) => (
        <li key={p.id}>{p.name}</li>
      ))}
    </ul>
  );
});

function MemoChild() {
  const [note, setNote] = useState('');
  const [products, setProducts] = useState([
    { id: 1, name: 'Keyboard' },
    { id: 2, name: 'Mouse' },
    { id: 3, name: 'Monitor' },
  ]);

  const addProduct = () => setProducts((prev) => [...prev, { id: prev.length + 1, name: `Product ${prev.length + 1}` }]);

  return (
    <div className="MemoChild">
      <label>
        Note: <input value={note} onChange={(event) => setNote(event.target.value)} data-testid="note" />
      </label>
      <button type="button" onClick={addProduct}>
        Add product
      </button>
      <ProductTable products={products} />
    </div>
  );
}

export default MemoChild;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** A parent state change (the note text) re-renders every child, including the slow table whose props are unchanged.
 *
 * **Solution:** `const ProductTable = memo(function ProductTable({ products }) { … })`. React now compares the props shallowly (`Object.is` for each prop) and skips the render when they are all equal.
 *
 * **React concepts:** `memo` is an optimization, not a guarantee. It only helps when the props are **referentially stable**: here `products` is a state value that keeps its reference until it is replaced. Always measure first (console, React DevTools Profiler, "Highlight updates").
 *
 * **Common mistakes:**
 * - Wrapping everything in `memo` "just in case": the prop comparison isn't free, and it adds noise.
 * - Passing new objects or functions as props (`style={{}}`, `onClick={() => …}`) makes `memo` useless (74-MemoCallback).
 * - Expecting `memo` to stop renders caused by the component's *own* state or context.
 *
 * **Alternatives:** Move the state down, or pass the table as `children` (50-RerenderDemo): it is often simpler. The React Compiler (opt-in) auto-memoizes.
 */
