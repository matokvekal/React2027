/*
 * 52-InfiniteLoop  ·  Fix the “Too many re-renders” crash   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Recognise the two most common causes of "Too many re-renders" and fix them.
 * Concepts: render must be pure, Too many re-renders, onClick={fn()} vs onClick={() => fn()}
 *
 * Task:
 *   1. The buggy components are not mounted until you tick "Run the code". Tick it, and the box crashes with "Too many re-renders". Press the ↺ button (top of the box) to recover.
 *   2. Bug 1 in 'ClickStats': 'doubled' is stored in state and set during render. Every set causes another render, forever. Derive it instead.
 *   3. Bug 2: the "Reset" button uses 'onClick={setClicks(0)}', which calls the setter during render. Pass a function instead.
 *
 * Expected result:
 *   - With "Run the code" ticked, the component works: "+1" increments the clicks, "doubled" shows clicks × 2, and "Reset" sets both to 0.
 *   - There are no errors in the console.
 */
import { useState } from 'react';
import './InfiniteLoop.css';

function ClickStats() {
  const [clicks, setClicks] = useState(0);
  const doubled = clicks * 2;

  return (
    <div className="InfiniteLoop__stats">
      <div data-testid="stats">
        clicks: {clicks} · doubled: {doubled}
      </div>
      <button type="button" onClick={() => setClicks((c) => c + 1)}>
        +1
      </button>
      <button type="button" onClick={() => setClicks(0)}>
        Reset
      </button>
    </div>
  );
}




function InfiniteLoop() {
  const [run, setRun] = useState(false);
  return (
    <div className="InfiniteLoop">
      <label className="InfiniteLoop__toggle">
        <input type="checkbox" checked={run} onChange={(event) => setRun(event.target.checked)} data-testid="run" /> Run the
        code
      </label>
      {run ? <ClickStats /> : <p className="InfiniteLoop__idle">Not running. Tick the box to mount the component.</p>}
    </div>
  );
}

export default InfiniteLoop;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** Calling a state setter while rendering schedules another render, which calls it again, and so on. React stops after 25 nested renders with "Too many re-renders". `onClick={setClicks(0)}` is the same bug in disguise: the setter runs during render, not on click.
 *
 * **Solution:** `const doubled = clicks * 2` (derived, no state), and `onClick={() => setClicks(0)}`.
 *
 * **React concepts:** Rendering must be pure: no side effects, and no state updates for the same component during its render. Values computed from state belong in plain variables.
 *
 * **Common mistakes:**
 * - "Fixing" the loop with an `if` guard around the setter: it works, but it keeps the redundant state.
 * - Moving the setter into `useEffect` without deps, which creates a different infinite loop (57-EffectLoops).
 *
 * **Alternatives:** For "adjust state when a prop changes", React documents a guarded render-phase update pattern. It is rarely needed; prefer deriving.
 */
