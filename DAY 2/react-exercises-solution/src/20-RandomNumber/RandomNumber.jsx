/*
 * 20-RandomNumber  ·  Show a random number from 1 to 100   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Store a generated value in state and display it. Practise writing a named event handler.
 * Concepts: useState, event handler, empty initial state
 *
 * Task:
 *   1. Create a state for the number. It starts empty ('null').
 *   2. Write a 'generate' handler that stores a random integer between 1 and 100 (inclusive).
 *   3. Show the number inside the blue '.box'.
 *
 * Expected result:
 *   - Before the first click the box is empty. Each click shows a new integer from 1 to 100.
 */
import { useState } from 'react';
import './RandomNumber.css';
function RandomNumber() {
	const [number, setNumber] = useState(null);

	const generate = () => {
		setNumber(Math.floor(Math.random() * 100) + 1);
	};

	return (
		<div className="RandomNumber">
			<p className="RandomNumber__explanation">
				When clicking on the button, make a random number (between 1-100) to appear in the box.
			</p>

			<button onClick={generate}>Generate number!</button>
			<div className="box">{number}</div>
		</div>
	);
}

export default RandomNumber;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #5):** The button has no handler and the box is empty.
 *
 * **Solution:** `const [number, setNumber] = useState(null)`, then `setNumber(Math.floor(Math.random() * 100) + 1)`.
 *
 * **React concepts:** A named handler function declared inside the component. `null` renders nothing, which is ideal for an "empty" state.
 *
 * **Common mistakes:**
 * - `Math.round(Math.random() * 100)` gives 0–100, and the edges are half as likely.
 * - `Math.random() * 100` without flooring gives decimals.
 * - Computing the random number during render: it changes on every render (and twice in StrictMode).
 *
 * **Alternatives:** A reusable `randomInt(min, max)` helper outside the component.
 */
