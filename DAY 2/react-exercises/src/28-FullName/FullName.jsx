/*
 * 28-FullName  ·  Green for a full name, red if not
 * ------------------------------------------------------------------
 * What we learn: Calculate a value (the background color) from state during render, instead of storing it in another state.
 * Concepts: controlled input, derived values, inline style
 *
 * Task:
 *   1. Make the input controlled with a 'text' state.
 *   2. Count the words in 'text' (tip: 'text.trim().split(/\s+/)').
 *   3. Exactly 2 words → green background; anything else → red; empty → no color.
 *
 * Expected result:
 *   - "Israel" is red, "Israel Israeli" is green, "a b c" is red, an empty input has no color.
 */
import './FullName.css';

function FullName() {
	// TODO 28-FullName: create a text state, and calculate the background color from it

	return (
		<div className="FullName">
			<p>
				Set the background of the input to <span className="valid">green</span> or{' '}
				<span className="invalid">red</span> to indicate whether the input contains a valid full name or not.
				<br />
				A valid full name must contain two words.
			</p>
			<div className="wrapper">
				<input />
			</div>
		</div>
	);
}

export default FullName;
