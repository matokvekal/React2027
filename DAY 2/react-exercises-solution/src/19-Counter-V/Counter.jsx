/*
 * 19-Counter  ·  Make the button increase the counter   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Store a value in state with 'useState', update it from an event handler, and watch React re-render.
 * Concepts: useState, onClick, re-render on state change
 *
 * Task:
 *   1. Create a 'count' state variable that starts at 0, using 'useState'.
 *   2. Show 'count' inside '.Counter__value' instead of the hard-coded 0.
 *   3. Make the "Increase" button add 1 on every click.
 *
 * Expected result:
 *   - Every click on "Increase" increases the number by 1: 0 → 1 → 2 → 3…
 */
import { useState } from 'react';
import './Counter.css';

function Counter() {
	const [count, setCount] = useState(0);

	return (
		<div className="Counter">
			<p>Make the button increase the value:</p>
			<button onClick={() => setCount(count + 1)}>Increase</button>
			<div className="Counter__value">{count}</div>
		</div>
	);
}

export default Counter;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #4):** The value is a hard-coded `0`, and the button does nothing.
 *
 * **Solution:** `const [count, setCount] = useState(0)`, `onClick={() => setCount(count + 1)}` and `{count}`.
 *
 * **React concepts:** State is memory that survives re-renders. Calling the setter schedules a re-render with the new value. A regular `let` variable resets on every render and does not trigger a render.
 *
 * **Common mistakes:**
 * - `let count = 0; count++`: the UI never updates.
 * - `count = count + 1` (assigning to the state variable) instead of calling the setter.
 * - Expecting `count` to change right after `setCount` in the same handler (see 38-FunctionalUpdates).
 *
 * **Alternatives:** The updater form `setCount((c) => c + 1)` is the safer habit when the new value depends on the previous one.
 */
