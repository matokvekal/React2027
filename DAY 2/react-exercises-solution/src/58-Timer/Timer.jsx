/*
 * 58-Timer  ·  Build a timer: Play / Pause / Reset   ✅ SOLUTION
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
import { useEffect, useState } from 'react';
import './Timer.css';
function Timer() {
	const [seconds, setSeconds] = useState(0);
	const [isRunning, setIsRunning] = useState(false);

	useEffect(() => {
		if (!isRunning) return;
		const intervalId = setInterval(() => {
			setSeconds((s) => s + 1);
		}, 1000);
		return () => clearInterval(intervalId);
	}, [isRunning]);

	return (
		<div className="Timer">
			<h3>Timer</h3>
			<ul className="Timer__explanation">
				<li><b>Play:</b> the timer should count the seconds and keep updating</li>
				<li><b>Pause:</b> should freeze the timer</li>
				<li><b>Reset:</b> should set the timer to 0</li>
			</ul>
			<div className="Timer__actions">
				<button onClick={() => setIsRunning(true)}>Play</button>
				<button onClick={() => setIsRunning(false)}>Pause</button>
				<button onClick={() => setSeconds(0)}>Reset</button>
			</div>
			<div className="Timer__value" data-testid="timer-value">{seconds}</div>
		</div>
	);
}

export default Timer;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #13):** Static buttons and a static 0.
 *
 * **Solution:**
 * ```
 * const [seconds, setSeconds] = useState(0);
 * const [isRunning, setIsRunning] = useState(false);
 * useEffect(() => {
 *   if (!isRunning) return;
 *   const id = setInterval(() => setSeconds((s) => s + 1), 1000);
 *   return () => clearInterval(id);
 * }, [isRunning]);
 * ```
 *
 * **React concepts:** Effects synchronise with an external system (the browser timer). The cleanup prevents leaks and double intervals: StrictMode mounts twice in development, and without the cleanup the timer would run at 2× speed. The updater function avoids a stale `seconds` captured by the interval callback.
 *
 * **Common mistakes:**
 * - Calling `setInterval` in the click handler without storing the id, so Play twice creates two intervals.
 * - `setSeconds(seconds + 1)` inside an interval created with `[isRunning]` deps: it is stuck at 1 (a stale closure, see 60-StaleClosure).
 * - No cleanup: the timer keeps running after unmount, and runs at double speed in StrictMode.
 *
 * **Alternatives:** Store the interval id in `useRef` and start and stop it in the handlers (69-RefValues and 84-LapStopwatch). Compute the elapsed time from `Date.now()` for accuracy.
 */
