/*
 * 26-Toggle  ·  Show / hide the blue circle on every click   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Flip a boolean state on every click and render an element conditionally.
 * Concepts: boolean state, toggle with !, conditional rendering
 *
 * Task:
 *   1. Create a boolean state (the circle starts visible).
 *   2. Every click flips it: 'true' → 'false' → 'true'…
 *   3. Render the blue circle only when the state is 'true'.
 *
 * Expected result:
 *   - The first click hides the circle, the next click shows it again, and so on.
 */
import { useState } from 'react';
import './Toggle.css';
function Toggle() {
	const [isVisible, setIsVisible] = useState(true);

	return (
		<div className="Toggle">
			<p>Clicking on the button below should hide the blue circle. Clicking again should display it.</p>
			<div className="wrapper">
				<button onClick={() => setIsVisible(!isVisible)}>Show/Hide the circle!</button>
				{isVisible && <div className="blue-circle"></div>}
			</div>
		</div>
	);
}

export default Toggle;

/*
 * ===== TEACHER NOTES =====
 * **Solution:** `const [isVisible, setIsVisible] = useState(true)`, `onClick={() => setIsVisible(!isVisible)}` and `{isVisible && <div className="blue-circle" />}`.
 *
 * **Compare with 19-Hide:** Hide only hides (forever). Toggle flips the boolean every click.
 *
 * **Alternatives:** `setIsVisible((v) => !v)`, the updater form, is the safer habit (see 38-FunctionalUpdates).
 */
