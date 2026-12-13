/*
 * 15-List  ·  Render the items as a list with map   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Turn an array of data into an array of JSX elements with 'Array.map', and give every element a 'key'.
 * Concepts: Array.map, rendering lists, keys
 *
 * Task:
 *   1. The component already holds an 'items' array in state.
 *   2. Inside the '<ul>', render one '<li>' per item with 'items.map(...)'.
 *   3. Give every '<li>' a unique 'key' prop.
 *
 * Expected result:
 *   - A bullet list: First item, Second item, Third item, Fourth item.
 *   - There is no "Each child in a list should have a unique key" warning in the console.
 */
import { useState } from 'react';
import './List.css';

function List() {

	const [items] = useState([
		'First item',
		'Second item',
		'Third item',
		'Fourth item'
	]);

	return (
		<div className="List">
			<h3>List:</h3>
			<p>Display a bullet point list of all the `items` in the state.</p>
			<ul>
				{items.map((item) => (
					<li key={item}>{item}</li>
				))}
			</ul>
		</div>
	);
}

export default List;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #3):** The `<ul>` is empty, although the data is already in state.
 *
 * **Solution:** `{items.map((item) => <li key={item}>{item}</li>)}`.
 *
 * **React concepts:** JSX can render arrays of elements. `map` turns data into elements. `key` tells React which element is which between renders.
 *
 * **Common mistakes:**
 * - Using `forEach`: it returns `undefined`, so nothing renders.
 * - Forgetting `return` inside a `map` callback that uses `{}` braces.
 * - No `key`, or `key={Math.random()}`, which remounts every item on every render.
 *
 * **Alternatives:** `key={index}` is acceptable *only* for static lists that never reorder or change (see 51-KeyedInputs). Here the strings are unique, so the item itself is a good key.
 */
