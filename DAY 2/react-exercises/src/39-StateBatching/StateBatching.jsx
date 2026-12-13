/*
 * 39-StateBatching  ·  Count the renders: one per click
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
import { flushSync } from 'react-dom';
import './StateBatching.css';

function StateBatching() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);

  console.log('[39-StateBatching] render', { a, b, c });

  // TODO 39-StateBatching: remove flushSync so React can batch the three updates into ONE render
  const updateAll = () => {
    flushSync(() => setA((x) => x + 1));
    flushSync(() => setB((x) => x + 1));
    flushSync(() => setC((x) => x + 1));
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
