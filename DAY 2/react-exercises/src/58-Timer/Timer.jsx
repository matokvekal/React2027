/*
 * 58-Timer  ·  Build a timer: Play / Pause / Reset
 * ------------------------------------------------------------------
 * What we learn: Run an interval only while a condition is true, and always clear it in the effect cleanup.
 * Concepts: useEffect, setInterval, cleanup, functional updates
 *
 * Task:
 *   1. Add two states: 'seconds' (a number) and 'isRunning' (a boolean).
 *   2. Play sets 'isRunning' to true, Pause sets it to false, and Reset sets 'seconds' to 0.
 *   3. In a 'useEffect' that depends on 'isRunning': when running, start a 'setInterval' that adds 1 every second, and return a cleanup that clears it.
 *   4. Use the updater form 'setSeconds((s) => s + 1)'. Why does 'seconds + 1' not work here?
 *
 * Expected result:
 *   - Play counts up once per second. Clicking Play repeatedly does not speed it up.
 *   - Pause freezes the value, and Play continues from it.
 *   - Reset shows 0 (and keeps counting if the timer is running).
 */
import './Timer.css';

function Timer() {
	// TODO 58-Timer: `seconds` and `isRunning` states, plus an effect that runs an interval while isRunning (with cleanup!)

	return (
		<div className="Timer">
			<h3>Timer</h3>
			<ul className="Timer__explanation">
				<li><b>Play:</b> the timer should count the seconds and keep updating</li>
				<li><b>Pause:</b> should freeze the timer</li>
				<li><b>Reset:</b> should set the timer to 0</li>
			</ul>
			<div className="Timer__actions">
				<button>Play</button>
				<button>Pause</button>
				<button>Reset</button>
			</div>
			<div className="Timer__value">0</div>
		</div>
	);
}

export default Timer;
