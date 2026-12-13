/*
 * 64-Weather  ·  Find the hottest and the coldest day   ✅ SOLUTION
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
import { useEffect, useState } from 'react';
import './Weather.css';
function Weather() {
	const [days, setDays] = useState([]);

	useEffect(() => {
		async function load() {
			const response = await fetch('/api/weather.json');
			const data = await response.json();
			setDays(data);
		}
		load();
	}, []);

	// start from the first day and keep the hotter / colder one (undefined while days is empty)
	const hottest = days.reduce((max, day) => (day.temperature > max.temperature ? day : max), days[0]);
	const coldest = days.reduce((min, day) => (day.temperature < min.temperature ? day : min), days[0]);

	return (
		<div className="Weather">
			<p>
				Use the following API to display the hottest and coldest days:<br />
				<code>/api/weather.json</code>
			</p>
			<div className="Weather__stats" data-testid="hottest">
				<strong>Hottest day is:</strong> {hottest ? `${hottest.day} (${hottest.temperature}°C)` : '…'}
			</div>
			<div className="Weather__stats" data-testid="coldest">
				<strong>Coldest day is:</strong> {coldest ? `${coldest.day} (${coldest.temperature}°C)` : '…'}
			</div>
		</div>
	);
}


export default Weather;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #10):** Static labels. The original S3 URL is gone, so the data is now in `public/api/weather.json`.
 *
 * **Solution:** An async loader inside the effect: `const res = await fetch(url); setDays(await res.json())`. Then:
 * `const hottest = days.reduce((max, d) => (d.temperature > max.temperature ? d : max), days[0])`
 * and the same with `<` for the coldest.
 *
 * **React concepts:** Keep the *raw* data as state, and *derive* the views. An async function inside the effect, because the effect itself cannot be `async`.
 *
 * **Common mistakes:**
 * - `reduce` without an initial value on an empty array throws a TypeError. Passing `days[0]` as the starting value avoids it: on an empty array `reduce` just returns `undefined`, and we show "…".
 * - `Math.max(...days)` on objects gives NaN. Use `Math.max(...days.map((d) => d.temperature))` and you lose the day name.
 * - Sorting the state array in place to find min and max: a mutation.
 *
 * **Alternatives:** `toSorted((a, b) => a.temperature - b.temperature)` and take the first and last items. A single `reduce` that returns `{ hottest, coldest }`.
 */
