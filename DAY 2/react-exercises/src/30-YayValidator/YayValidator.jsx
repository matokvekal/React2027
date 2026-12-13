/*
 * 30-YayValidator  ·  Turn the input green when it contains “yay”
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
import './YayValidator.css';

function YayValidator() {
	// TODO 30-YayValidator: keep the input value in state (controlled input) and derive isYay from it

	return (
		<div className="YayValidator">
			<p>
				When the input contains the value "yay",
				change the input's background color to <span className="YayValidator__sample">green</span>:
			</p>
			<input type="text" className="text-box" />
		</div>
	);
}

export default YayValidator;
