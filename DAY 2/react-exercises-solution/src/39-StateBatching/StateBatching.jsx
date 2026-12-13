/*
 * 39-StateBatching  ·  Count the renders: one per click   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: See that React batches several state updates into one render, even inside timeouts and promises (React 18+).
 * Concepts: automatic batching, flushSync, render count
 *
 * Task:
 *   1. Open the console. Every render logs '[39-StateBatching] render'. StrictMode renders twice in development, but React 19 dims the second log.
 *   2. Click "Update all (click)". It updates 3 states and logs 3 renders, because someone wrapped every update in 'flushSync'. Remove the 'flushSync' calls so React can batch.
 *   3. Predict, then check: how many renders do "Update all (setTimeout)" and "Update all (after await)" cause?
 *
 * Expected result:
 *   - Each button causes exactly one render (one '[39-StateBatching] render' line, not counting the dimmed StrictMode duplicate).
 *   - All three values change together.
 */
import { useState } from 'react';
import './StateBatching.css';


function StateBatching() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);

  console.log('[39-StateBatching] render', { a, b, c });

  const updateAll = () => {
    setA((x) => x + 1);
    setB((x) => x + 1);
    setC((x) => x + 1);
  };

  const updateInTimeout = () => {
    setTimeout(() => {
      setA((x) => x + 1);
      setB((x) => x + 1);
      setC((x) => x + 1);
    }, 0);
  };

  const updateAfterAwait = async () => {
    await Promise.resolve();
    setA((x) => x + 1);
    setB((x) => x + 1);
    setC((x) => x + 1);
  };

  return (
    <div className="StateBatching">
      <div className="StateBatching__values" data-testid="values">
        a = {a} · b = {b} · c = {c}
      </div>
      <button type="button" onClick={updateAll}>
        Update all (click)
      </button>
      <button type="button" onClick={updateInTimeout}>
        Update all (setTimeout)
      </button>
      <button type="button" onClick={updateAfterAwait}>
        Update all (after await)
      </button>
    </div>
  );
}

export default StateBatching;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** `flushSync` forces React to render synchronously after each update, which defeats batching: 3 updates cause 3 renders.
 *
 * **Solution:** Call the three setters normally. React 18+ **automatically batches** updates in event handlers, timeouts, promises and native handlers, so each button causes one render.
 *
 * **React concepts:** Batching: React waits until the handler finishes, then renders once with all the queued updates. `flushSync` is an escape hatch, for example to read the DOM right after an update.
 *
 * **Common mistakes:**
 * - Expecting 3 renders from 3 `setState` calls.
 * - Believing that updates in `setTimeout` are not batched: that was React 17 behavior.
 * - Counting the dimmed StrictMode double-render log as an extra render.
 *
 * **Alternatives:** Group related values in one object state or in `useReducer`, so one update changes them all.
 */
