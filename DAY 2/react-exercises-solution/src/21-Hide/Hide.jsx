/*
 * 21-Hide  ·  Click the button → the text disappears forever   ✅ SOLUTION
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
import { useState } from 'react';
import './Hide.css';
function Hide() {
	const [isVisible, setIsVisible] = useState(true);

	return (
		<div className="Hide">
			<button onClick={() => setIsVisible(false)}>Hide text now!</button>
			{isVisible && (
				<p>
					You can read this text,
					but if you click the button it should disappear. Forever.
				</p>
			)}
		</div>
	);
}

export default Hide;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #2):** The text is always rendered.
 *
 * **Solution:** `const [isVisible, setIsVisible] = useState(true)`, `onClick={() => setIsVisible(false)}`, and `{isVisible && <p>…</p>}`.
 *
 * **React concepts:** UI = f(state). To hide something, change the state and let the render decide, instead of manipulating the DOM.
 *
 * **Common mistakes:**
 * - `document.querySelector('p').style.display = 'none'`: direct DOM manipulation that React will overwrite.
 * - A toggle `setIsVisible(!isVisible)`: the task says "forever".
 *
 * **Alternatives:** `style={{ display: isVisible ? 'block' : 'none' }}` keeps the element in the DOM. That is useful when you must keep its internal state, but it is not what this task asks for.
 */
