/*
 * 74-MemoCallback  ·  Fix memo with useCallback
 * ------------------------------------------------------------------
 * What we learn: Understand why 'memo' stops working when a parent passes a new function or object on every render, and fix it with 'useCallback' and stable values.
 * Concepts: useCallback, referential equality of functions, inline objects as props
 *
 * Task:
 *   1. 'ItemList' is already wrapped in 'memo'. Still, typing in "Search draft" logs '[74-MemoCallback] ItemList render' on every keystroke. Why?
 *   2. Fix 1: the 'onRemove' arrow function is re-created on every render. Wrap it in 'useCallback'. Use the updater form 'setItems((prev) => …)' so the dependency list can be empty.
 *   3. Fix 2: the 'style={{ color: "#2a5d8f" }}' object is also new on every render. Move it into a constant outside the component.
 *
 * Expected result:
 *   - Typing no longer re-renders 'ItemList'.
 *   - Removing an item still works and re-renders the list.
 */
import { memo, useState } from 'react';
import './MemoCallback.css';

const ItemList = memo(function ItemList({ items, onRemove, style }) {
  console.log('[74-MemoCallback] ItemList render');
  return (
    <ul style={style} className="MemoCallback__list">
      {items.map((item) => (
        <li key={item.id}>
          {item.name}{' '}
          <button type="button" onClick={() => onRemove(item.id)}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
});

function MemoCallback() {
  const [draft, setDraft] = useState('');
  const [items, setItems] = useState([
    { id: 1, name: 'Apples' },
    { id: 2, name: 'Bread' },
    { id: 3, name: 'Cheese' },
  ]);

  // TODO 74-MemoCallback: this function is NEW on every render → memo on ItemList can't help
  const handleRemove = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="MemoCallback">
      <label>
        Search draft: <input value={draft} onChange={(event) => setDraft(event.target.value)} data-testid="draft" />
      </label>
      {/* TODO 74-MemoCallback: the inline style object is ALSO new on every render */}
      <ItemList items={items} onRemove={handleRemove} style={{ color: '#2a5d8f' }} />
    </div>
  );
}

export default MemoCallback;
