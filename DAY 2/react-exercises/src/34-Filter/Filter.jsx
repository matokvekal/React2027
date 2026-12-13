/*
 * 34-Filter  ·  Filter the list as you type
 * ------------------------------------------------------------------
 * What we learn: Combine a controlled input with 'Array.filter' to derive the visible list on every render, without storing the filtered list.
 * Concepts: controlled input, Array.filter, derived state, keys
 *
 * Task:
 *   1. Make the search input controlled with a 'query' state.
 *   2. Compute 'visibleItems' during render: the items whose text contains the query, case-insensitive.
 *   3. Render 'visibleItems' instead of 'items'. Do not store the filtered list in state.
 *   4. Bonus: replace 'key={index}' with a stable key, and show "No results" when nothing matches.
 *
 * Expected result:
 *   - Typing "big" shows "Big fox" and "Big ant".
 *   - Typing "SMALL" shows the two "Small …" items.
 *   - Clearing the input shows all 5 items again. A query with no match shows "No results".
 */
import {useState} from 'react';
import './Filter.css';

function Filter() {

	const [items] = useState([
		'Big fox',
		'Small elephant',
		'Big ant',
		'Small dinosaur',
		'Medium dog'
	]);
	// TODO 34-Filter: query state + derive the visible items (case-insensitive)

	return (
		<div className="Filter">
			<p>Filter the list as you type.</p>
			<input placeholder="Search..." className="Filter__textbox" />
			<ul>
				{items.map((item, index) => {
					return <li key={index}>{item}</li>;
				})}
			</ul>
		</div>
	)
}

export default Filter;
