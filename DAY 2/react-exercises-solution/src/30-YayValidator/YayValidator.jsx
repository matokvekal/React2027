/*
 * 30-YayValidator  ·  Turn the input green when it contains “yay”   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Turn an input into a controlled input ('value' + 'onChange') and derive a visual state from its value.
 * Concepts: controlled input, onChange, derived value, conditional style
 *
 * Task:
 *   1. Keep the input text in state, using 'value={text}' and an 'onChange' handler.
 *   2. Derive 'isYay' during render: the text contains "yay". Don't store it in a second state.
 *   3. When 'isYay' is true, make the input's background green (inline style or a CSS class).
 *
 * Expected result:
 *   - Typing "hooray yay!" turns the input green. Removing "yay" turns it back to white.
 */
import { useState } from 'react';
import './YayValidator.css';
function YayValidator() {
	const [text, setText] = useState('');
	const isYay = text.toLowerCase().includes('yay');

	return (
		<div className="YayValidator">
			<p>
				When the input contains the value "yay",
				change the input's background color to <span className="YayValidator__sample">green</span>:
			</p>
			<input
				type="text"
				className="text-box"
				value={text}
				onChange={(event) => setText(event.target.value)}
				style={{ backgroundColor: isYay ? '#a5d6a7' : 'white' }}
			/>
		</div>
	);
}

export default YayValidator;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #6):** The input is uncontrolled, and nothing reacts to its value.
 *
 * **Solution:** `const [text, setText] = useState('')`, `const isYay = text.toLowerCase().includes('yay')`, and `style={{ backgroundColor: isYay ? '#a5d6a7' : 'white' }}`.
 *
 * **React concepts:** Controlled inputs: React state is the single source of truth. Derived values are computed on every render.
 *
 * **Common mistakes:**
 * - `value` without `onChange` makes the input read-only, and React warns.
 * - Storing `isYay` in a second state and syncing it with an effect.
 * - `text === 'yay'` instead of "contains".
 *
 * **Alternatives:** A CSS class instead of an inline style: `className={`text-box ${isYay ? 'text-box--yay' : ''}`}`. Case-sensitive matching is also acceptable if agreed.
 */
