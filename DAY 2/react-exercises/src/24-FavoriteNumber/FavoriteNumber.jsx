/*
 * 24-FavoriteNumber  ·  Click a number → write it in the blue box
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
import './FavoriteNumber.css';

function FavoriteNumber() {
	const numbers = [1, 2, 3];
	// TODO 24-FavoriteNumber: create a state for the chosen number (start with null)

	return (
		<div className="FavoriteNumber">
			<p>Clicking on one of the following buttons should write its number in the blue box below.</p>
			<div className="buttons">
				{/* TODO 24-FavoriteNumber: render one button per number with numbers.map() and save the number on click */}
				<button>1</button>
				<button>2</button>
				<button>3</button>
			</div>
			<div className="chosenNumber">
				{/* THE CHOSEN NUMBER SHOULD BE WRITTEN HERE */}
			</div>
		</div>
	);
}

export default FavoriteNumber;
