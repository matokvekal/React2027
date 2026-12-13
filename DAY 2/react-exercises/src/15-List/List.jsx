/*
 * 15-List  ·  Render the items as a list with map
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

	// eslint-disable-next-line no-unused-vars
	const [items, setItems] = useState([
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
				{/* TODO 15-List: render one <li> per item using items.map() — remember the key */}
			</ul>
		</div>
	);
}

export default List;
