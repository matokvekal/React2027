/*
 * 38-FunctionalUpdates  ·  Make “+3” really add 3   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Understand that state is a snapshot per render, and use the updater form 'setX(prev => …)' when the new value depends on the previous one.
 * Concepts: state snapshot, updater function, queued updates
 *
 * Task:
 *   1. Click "+3". It calls 'setCount(count + 1)' three times, but the count grows by only 1. Why?
 *   2. Fix "+3" with the updater form 'setCount((c) => c + 1)'.
 *   3. Click "+1 in 2s" three times quickly. After 2 seconds the count grows by only 1. Fix it the same way.
 *
 * Expected result:
 *   - "+3" adds exactly 3.
 *   - Clicking "+1 in 2s" three times quickly adds 3 after the delay.
 */
import { useState } from 'react';
import './FunctionalUpdates.css';

function FunctionalUpdates() {
  const [count, setCount] = useState(0);

  const addThree = () => {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  };

  const addLater = () => {
    setTimeout(() => {
      setCount((c) => c + 1);
    }, 2000);
  };

  return (
    <div className="FunctionalUpdates">
      <div className="FunctionalUpdates__value" data-testid="count">
        {count}
      </div>
      <button type="button" onClick={addThree}>
        +3
      </button>
      <button type="button" onClick={addLater}>
        +1 in 2s
      </button>
      <button type="button" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default FunctionalUpdates;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** Inside one render, `count` is a constant snapshot. Three `setCount(count + 1)` calls all compute `0 + 1`. The delayed callbacks capture the *old* `count` from the render in which they were created.
 *
 * **Solution:** `setCount((c) => c + 1)`. React queues updater functions and runs each one with the latest pending value.
 *
 * **React concepts:** State as a snapshot, the update queue, and closures capturing render values. This leads into stale closures (60-StaleClosure).
 *
 * **Common mistakes:**
 * - Thinking `setCount` changes `count` immediately: `console.log(count)` right after it prints the old value.
 * - Mixing `setCount(5)` and `setCount((c) => c + 1)` without knowing the result (it is 6).
 *
 * **Alternatives:** Compute the result once: `setCount(count + 3)`. That works for "+3" but not for the delayed updates.
 */
