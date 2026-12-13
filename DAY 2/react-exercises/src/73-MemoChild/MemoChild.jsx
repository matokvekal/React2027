/*
 * 73-MemoChild  ·  Skip the useless re-render with React.memo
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
import './MemoChild.css';

function slowDown(ms) {
  const start = performance.now();
  while (performance.now() - start < ms) {
    // artificially expensive render
  }
}

// TODO 73-MemoChild: this component re-renders even when `products` didn't change → wrap it in memo()
function ProductTable({ products }) {
  console.log('[73-MemoChild] ProductTable render');
  slowDown(40);
  return (
    <ul className="MemoChild__table">
      {products.map((p) => (
        <li key={p.id}>{p.name}</li>
      ))}
    </ul>
  );
}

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
