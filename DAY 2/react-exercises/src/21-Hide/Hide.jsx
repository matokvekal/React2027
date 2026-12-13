/*
 * 21-Hide  ·  Click the button → the text disappears forever
 * ------------------------------------------------------------------
 * What we learn: Use a boolean state to decide whether an element is rendered at all.
 * Concepts: boolean state, conditional rendering
 *
 * Task:
 *   1. Add a boolean state (for example 'isVisible', starting as 'true').
 *   2. Clicking the button sets it to 'false'.
 *   3. Render the paragraph only while it is visible. Do not use CSS to hide it: remove it from the DOM.
 *
 * Expected result:
 *   - After the click the paragraph disappears from the DOM and never comes back ("Forever"). Use the ↺ button (top of the box) to try again.
 */
import './Hide.css';

function Hide() {
	// TODO 21-Hide: a boolean state that controls whether the paragraph is rendered

	return (
		<div className="Hide">
			<button>Hide text now!</button>
			<p>
				You can read this text,
				but if you click the button it should disappear. Forever.
			</p>
		</div>
	);
}

export default Hide;
