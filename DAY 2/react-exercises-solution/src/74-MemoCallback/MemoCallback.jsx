/*
 * 74-MemoCallback  ·  Fix memo with useCallback   ✅ SOLUTION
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
import { useCallback } from 'react';
import './MemoCallback.css';
const LIST_STYLE = { color: '#2a5d8f' };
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

  const handleRemove = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <div className="MemoCallback">
      <label>
        Search draft: <input value={draft} onChange={(event) => setDraft(event.target.value)} data-testid="draft" />
      </label>
      <ItemList items={items} onRemove={handleRemove} style={LIST_STYLE} />
    </div>
  );
}

export default MemoCallback;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** `memo` compares props by reference. `() => …` and `{ … }` written inline create **new** references on every render, so `ItemList` always looks "changed".
 *
 * **Solution:**
 * ```
 * const LIST_STYLE = { color: '#2a5d8f' };
 * const handleRemove = useCallback((id) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
 * <ItemList items={items} onRemove={handleRemove} style={LIST_STYLE} />
 * ```
 *
 * **React concepts:** `useCallback(fn, deps)` returns the **same function** until a dependency changes. It is only useful when the function is passed to a memoized child, or used as an effect dependency. The updater form removes `items` from the dependencies.
 *
 * **Common mistakes:**
 * - `useCallback` without `memo` on the child: no benefit.
 * - `useCallback(() => setItems(items.filter(...)), [])`: a stale `items` (stale closure). Either list `[items]` or use the updater form.
 * - Wrapping every handler in `useCallback` everywhere.
 *
 * **Alternatives:** `useMemo(() => (id) => …, [])` (equivalent). Move the handler into the child and pass `setItems`. The React Compiler does this automatically.
 */
