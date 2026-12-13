/*
 * 25-ColorButtons  ·  Click a color → paint the TEXT in it   ✅ SOLUTION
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
import { useState } from 'react';
import './ColorButtons.css';
function ColorButtons() {
	const [color, setColor] = useState(null);

	return (
		<div className="ColorButtons">
			<p>Clicking on one of the buttons should paint the "TEXT" in the color it represents.</p>
			<div className="buttons">
				<button onClick={() => setColor('red')}>Red</button>
				<button onClick={() => setColor('green')}>Green</button>
				<button onClick={() => setColor('blue')}>Blue</button>
			</div>
			<div className="text" style={{ color }}>
				TEXT
			</div>
		</div>
	);
}

export default ColorButtons;

/*
 * ===== TEACHER NOTES =====
 * **Solution:** a `color` state (starts as `null` = default color) and `style={{ color }}` on the text.
 *
 * **React concepts:** inline styles in React are an object with camelCase keys: `style={{ color: 'red' }}`, not a string.
 *
 * **Common mistakes:** `style="color: red"` (a string) throws an error in React.
 */
