/*
 * 64-Weather  ·  Find the hottest and the coldest day
 * ------------------------------------------------------------------
 * What we learn: Fetch data, keep the raw response in state, and derive summary values (max and min) during render.
 * Concepts: fetch, async/await in effects, Array.reduce, derived data from a response
 *
 * Task:
 *   1. Fetch '/api/weather.json' on mount. Use an 'async' function declared inside the effect. The response is '[{ day, temperature }, …]'.
 *   2. Store the raw array in state.
 *   3. Derive the hottest and the coldest entry during render with 'reduce'. Don't store them in extra states.
 *   4. Display them as "Wednesday (35°C)". Before the data arrives, show "…".
 *
 * Expected result:
 *   - "Hottest day is: Wednesday (35°C)" and "Coldest day is: Thursday (19°C)".
 */
import './Weather.css';

function Weather() {
	// TODO 64-Weather: fetch /api/weather.json, store the array, derive hottest & coldest with reduce

	return (
		<div className="Weather">
			<p>
				Use the following API to display the hottest and coldest days:<br />
				<code>/api/weather.json</code>
			</p>
			<div className="Weather__stats">
				<strong>Hottest day is:</strong>
			</div>
			<div className="Weather__stats">
				<strong>Coldest day is:</strong>
			</div>
		</div>
	);
}

export default Weather;
