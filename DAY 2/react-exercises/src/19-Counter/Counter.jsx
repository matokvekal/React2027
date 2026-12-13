/*
 * 19-Counter  ·  Make the button increase the counter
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
// TODO 19-Counter: import useState from 'react'
import './Counter.css';

function Counter() {
	// TODO 19-Counter: create a `count` state that starts at 0

	return (
		<div className="Counter">
			<p>Make the button increase the value:</p>
			{/* TODO 19-Counter: increase the count on click and display it */}
			<button>Increase</button>
			<div className="Counter__value">0</div>
		</div>
	);
}

export default Counter;
