/*
 * 26-Toggle  ·  Show / hide the blue circle on every click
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
import './Toggle.css';

function Toggle() {
	// TODO 26-Toggle: create a boolean state: is the circle visible?

	return (
		<div className="Toggle">
			<p>Clicking on the button below should hide the blue circle. Clicking again should display it.</p>
			<div className="wrapper">
				{/* TODO 26-Toggle: flip the boolean on click, and render the circle only when it is visible */}
				<button>Show/Hide the circle!</button>
				<div className="blue-circle"></div>
			</div>
		</div>
	);
}

export default Toggle;
