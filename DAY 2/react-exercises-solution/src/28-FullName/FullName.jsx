/*
 * 28-FullName  ·  Green for a full name, red if not   ✅ SOLUTION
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
import { useState } from 'react';
import './FullName.css';
function FullName() {
	const [text, setText] = useState('');

	const words = text.trim().split(/\s+/);
	let background;
	if (text.trim() === '') background = 'white';
	else if (words.length === 2) background = 'lightgreen';
	else background = 'salmon';

	return (
		<div className="FullName">
			<p>
				Set the background of the input to <span className="valid">green</span> or{' '}
				<span className="invalid">red</span> to indicate whether the input contains a valid full name or not.
				<br />
				A valid full name must contain two words.
			</p>
			<div className="wrapper">
				<input value={text} onChange={(e) => setText(e.target.value)} style={{ background }} />
			</div>
		</div>
	);
}

export default FullName;

/*
 * ===== TEACHER NOTES =====
 * **Solution:** store ONLY the text in state. The color is **derived** from the text during render:
 * `const words = text.trim().split(/\s+/)` → green when there are exactly 2 words, red otherwise, no color when empty.
 *
 * **React concepts:** derived state. Don't keep `color` in a second state: it can be calculated from `text` on every render (see 42-CartTotal).
 *
 * **Common mistakes:**
 * - A second `color` state updated in onChange: works, but two states can go out of sync.
 * - `split(' ')` counts double spaces as words. `trim()` + `split(/\s+/)` is more robust.
 */
