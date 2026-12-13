/*
 * 25-ColorButtons  ·  Click a color → paint the TEXT in it
 * ------------------------------------------------------------------
 * What we learn: Keep a string in state and use it in an inline 'style' object.
 * Concepts: useState, inline style object
 *
 * Task:
 *   1. Create a 'color' state.
 *   2. Each button sets its color: "red", "green" or "blue".
 *   3. Paint "TEXT" with 'style={{ color: ... }}'.
 *
 * Expected result:
 *   - Clicking Red / Green / Blue paints "TEXT" in that color.
 */
import './ColorButtons.css';

function ColorButtons() {
	// TODO 25-ColorButtons: create a state for the chosen color

	return (
		<div className="ColorButtons">
			<p>Clicking on one of the buttons should paint the "TEXT" in the color it represents.</p>
			<div className="buttons">
				{/* TODO 25-ColorButtons: every button sets its color */}
				<button>Red</button>
				<button>Green</button>
				<button>Blue</button>
			</div>
			{/* TODO 25-ColorButtons: paint the text with an inline style */}
			<div className="text">TEXT</div>
		</div>
	);
}

export default ColorButtons;
