/*
 * 27-Mirror  ·  Mirror the input into the blue box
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
import './Mirror.css';

function Mirror() {
	// TODO 27-Mirror: create a text state (start with an empty string '')

	return (
		<div className="Mirror">
			<p>The blue box should always display the exact same content as appeared in the input.</p>
			<div className="wrapper">
				{/* TODO 27-Mirror: make the input controlled (value + onChange) */}
				<input type="text" />
				<div className="blue-box">
					{/* The mirrored text should be displayed here */}
				</div>
			</div>
		</div>
	);
}

export default Mirror;
