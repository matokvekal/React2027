/*
 * 22-LastClick  ·  Show which button was clicked last   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Share one handler between several buttons by passing an argument to it.
 * Concepts: useState, passing arguments to handlers, rendering buttons from an array
 *
 * Task:
 *   1. Store the number of the last clicked button in state. Before any click, show "–".
 *   2. Write one handler 'handleClick(number)' and use it for all three buttons.
 *   3. Bonus: render the three buttons with '[1, 2, 3].map(...)'.
 *
 * Expected result:
 *   - The box shows "–" first, then the number of the most recently clicked button.
 */
import { useState } from 'react';
import './LastClick.css';

const BUTTONS = [1, 2, 3];
function LastClick() {
	const [lastClicked, setLastClicked] = useState('–');

	const handleClick = (number) => setLastClicked(number);

	return (
		<div className="LastClick">
			<p>
				There are <b>{BUTTONS.length}</b> buttons.<br />
				Make the box show the number of the last clicked button.
			</p>
			<div className="LastClick__buttons">
				{BUTTONS.map((number) => (
					<button key={number} onClick={() => handleClick(number)}>
						{number}
					</button>
				))}
			</div>
			<div className="LastClick__box">
				{lastClicked}
			</div>
		</div>
	)
}

export default LastClick;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #9):** The box always shows a hard-coded 1.
 *
 * **Solution:** `const [lastClicked, setLastClicked] = useState('–')` (the starting value is what the box shows before any click), one `handleClick(number)` used by all buttons, and `{lastClicked}`.
 *
 * **React concepts:** Passing arguments with an inline arrow function. Generating repeated UI from an array. The initial state value is shown on the first render.
 *
 * **Common mistakes:**
 * - `onClick={setLastClicked(1)}`: called during render, which loops forever (see 52-InfiniteLoop).
 * - Three separate states, one per button.
 *
 * **Alternatives:** A `data-number` attribute read with `event.currentTarget.dataset.number` (it is a string!).
 */
