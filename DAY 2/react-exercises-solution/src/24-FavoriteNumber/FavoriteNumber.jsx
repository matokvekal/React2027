/*
 * 24-FavoriteNumber  ·  Click a number → write it in the blue box   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Render buttons from an array with 'map', and pass each button its own value in the click handler.
 * Concepts: useState, Array.map, passing a value to a handler
 *
 * Task:
 *   1. Render the three buttons from the 'numbers' array with 'numbers.map(...)' (remember the 'key').
 *   2. Clicking a button saves its number in state.
 *   3. Show the chosen number in the blue box.
 *
 * Expected result:
 *   - Clicking 1, 2 or 3 writes that number in the blue box.
 */
import { useState } from 'react';
import './FavoriteNumber.css';
function FavoriteNumber() {
	const numbers = [1, 2, 3];
	const [chosenNumber, setChosenNumber] = useState(null);

	return (
		<div className="FavoriteNumber">
			<p>Clicking on one of the following buttons should write its number in the blue box below.</p>
			<div className="buttons">
				{numbers.map((number) => (
					<button key={number} onClick={() => setChosenNumber(number)}>
						{number}
					</button>
				))}
			</div>
			<div className="chosenNumber">
				{chosenNumber}
			</div>
		</div>
	);
}

export default FavoriteNumber;

/*
 * ===== TEACHER NOTES =====
 * **Solution:** one `chosenNumber` state. Render the buttons with `numbers.map(...)`, and every button calls `setChosenNumber(number)` with ITS number.
 *
 * **Common mistakes:**
 * - `onClick={setChosenNumber(number)}`: calls the setter during render (infinite loop). Use an arrow function.
 * - Forgetting the `key` on the mapped buttons.
 */
