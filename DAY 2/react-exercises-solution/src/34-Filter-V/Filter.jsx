/*
 * 34-Filter  ·  Filter the list as you type   ✅ SOLUTION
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
	const [query, setQuery] = useState('');

	const visibleItems = items.filter((item) => item.toLowerCase().includes(query.toLowerCase()));

	return (
		<div className="Filter">
			<p>Filter the list as you type.</p>
			<input
				placeholder="Search..."
				className="Filter__textbox"
				value={query}
				onChange={(event) => setQuery(event.target.value)}
			/>
			<ul>
				{visibleItems.map((item) => (
					<li key={item}>{item}</li>
				))}
			</ul>
			{visibleItems.length === 0 && <p>No results</p>}
		</div>
	)
}

export default Filter;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #14):** The input is not connected to anything, so the list never changes.
 *
 * **Solution:** `const [query, setQuery] = useState('')` and `const visibleItems = items.filter((item) => item.toLowerCase().includes(query.toLowerCase()))`.
 *
 * **React concepts:** **Derived state**: the filtered list is computed from `items` and `query` on every render. Store the minimum state; compute the rest.
 *
 * **Common mistakes:**
 * - Filtering the *state* array in place, or calling `setItems(filtered)`, which loses the original items forever.
 * - Storing `filteredItems` in a second state and syncing it in `onChange` or an effect.
 * - Forgetting case-insensitivity on one side of the comparison.
 *
 * **Alternatives:** `useMemo` for very large lists (75-UseMemoExpensive). `useDeferredValue` to keep typing smooth. `trim()` the query.
 */
