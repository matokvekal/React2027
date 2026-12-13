/*
 * 27-Mirror  ·  Mirror the input into the blue box   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Connect an input to state (a controlled input) and show the same state somewhere else.
 * Concepts: controlled input, onChange, event.target.value
 *
 * Task:
 *   1. Create a 'text' state that starts as an empty string.
 *   2. Connect the input: 'value={text}' and 'onChange' that saves 'e.target.value'.
 *   3. Show 'text' inside the blue box.
 *
 * Expected result:
 *   - Every letter you type appears in the blue box immediately.
 */
import { useState } from 'react';
import './Mirror.css';
function Mirror() {
	const [text, setText] = useState('');

	return (
		<div className="Mirror">
			<p>The blue box should always display the exact same content as appeared in the input.</p>
			<div className="wrapper">
				<input type="text" value={text} onChange={(e) => setText(e.target.value)} />
				<div className="blue-box">
					{text}
				</div>
			</div>
		</div>
	);
}

export default Mirror;

/*
 * ===== TEACHER NOTES =====
 * **Solution:** a controlled input: `value={text}` + `onChange={(e) => setText(e.target.value)}`, and `{text}` in the box.
 *
 * **Common mistakes:**
 * - `useState(null)` with `value={text}`: React warns about switching from uncontrolled to controlled. Start with `''`.
 * - `value` without `onChange`: the input becomes read-only.
 */
