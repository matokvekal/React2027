/*
 * 23-Record  ·  Show the time of the last click   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Save a value that is created inside an event handler (the click time) in state, and display it.
 * Concepts: useState, onClick, Date
 *
 * Task:
 *   1. Create a state that starts as 'null'.
 *   2. On every click, store 'new Date().toLocaleString()' in it.
 *   3. Show the value inside the blue box.
 *
 * Expected result:
 *   - Every click on "Click Here" updates the blue box with the current date and time.
 */
import { useState } from 'react';
import './Record.css';
function Record() {
	const [lastClick, setLastClick] = useState(null);

	return (
		<div className="Record">
			<p>Clicking on the button should display the date and time of the last click in the blue box.</p>
			<div className="wrapper">
				<button className="recorder" onClick={() => setLastClick(new Date().toLocaleString())}>
					Click Here
				</button>
			</div>
			<div className="blue-box">
				{lastClick}
			</div>
		</div>
	);
}

export default Record;

/*
 * ===== TEACHER NOTES =====
 * **Solution:** keep the last click time in state (`null` before the first click) and set it with `new Date().toLocaleString()` in the click handler.
 *
 * **Common mistakes:**
 * - Computing the date directly in the JSX: it changes on every render, not only on click.
 * - Storing it in a `let` variable: the UI never updates.
 */
