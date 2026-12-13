/*
 * 22-LastClick  ·  Show which button was clicked last
 * ------------------------------------------------------------------
 * What we learn: Share one handler between several buttons by passing an argument to it.
 * Concepts: useState, passing arguments to handlers, rendering buttons from an array
 *
 * Task:
 *   1. Store the number of the last clicked button in state. Before any click, show "–".
 *   2. Write one handler 'handleClick(number)' and use it for all three buttons.
 *   3. Bonus: render the three buttons with '[1, 2, 3].map(...)'.
 *
 * Expected result:
 *   - The box shows "–" first, then the number of the most recently clicked button.
 */
import './LastClick.css';

const BUTTONS = [1, 2, 3];

function LastClick() {
	// TODO 22-LastClick: store the last clicked button number (null before any click)

	return (
		<div className="LastClick">
			<p>
				There are <b>{BUTTONS.length}</b> buttons.<br />
				Make the box show the number of the last clicked button.
			</p>
			<div className="LastClick__buttons">
				<button>1</button>
				<button>2</button>
				<button>3</button>
			</div>
			<div className="LastClick__box">
				1
			</div>
		</div>
	)
}

export default LastClick;
