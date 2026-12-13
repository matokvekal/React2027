/*
 * 29-President  ·  Click a president → show his full name   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Store the selected object in state, and derive the text to display from it.
 * Concepts: object in state, onClick on list items, image imports
 *
 * Task:
 *   1. Store the selected president in state (the whole object, or 'null' before any click).
 *   2. Clicking an image selects that president.
 *   3. Show the full name ("Barack Obama") after "You selected:". Before any click, show "nobody yet".
 *   4. Bonus: highlight the selected image with the 'president-list__selected' class, and replace the index keys with a stable key.
 *
 * Expected result:
 *   - Clicking a portrait shows that president's full name. Clicking another one updates it.
 */
import { useState } from 'react';
import bill from './images/bill.jpeg';
import george from './images/george.jpeg';
import barack from './images/barack.jpeg';
import './President.css';

function President() {

	const [presidents] = useState([
		{
			firstName: 'Bill',
			lastName: 'Clinton',
			image: bill
		},
		{
			firstName: 'George',
			lastName: 'Bush',
			image: george
		},
		{
			firstName: 'Barack',
			lastName: 'Obama',
			image: barack
		}
	]);
	const [selected, setSelected] = useState(null);

	return (
		<div className="President">
			<p>When clicking on a president, display his <strong>full</strong> name below.</p>
			<div className="president-list">
				{presidents.map((president) => (
					<img
						key={president.lastName}
						src={president.image}
						alt={`${president.firstName} ${president.lastName}`}
						className={selected === president ? 'president-list__selected' : ''}
						onClick={() => setSelected(president)}
					/>
				))}
			</div>
			<div>
				<strong>You selected: </strong>
				<span data-testid="president-name">
					{selected ? `${selected.firstName} ${selected.lastName}` : 'nobody yet'}
				</span>
			</div>
		</div>
	);
}

export default President;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #11):** The images are not clickable and "Full name here" is static.
 * Migration note: the original used `require('./images/' + name).default`, which only works with webpack. Vite needs static `import`s, so the images are imported at the top.
 *
 * **Solution:** `const [selected, setSelected] = useState(null)`, `onClick={() => setSelected(president)}`, and `{selected ? `${selected.firstName} ${selected.lastName}` : 'nobody yet'}`.
 *
 * **React concepts:** State can hold objects. Derive display values (the full name) instead of storing them. Image imports return URLs.
 *
 * **Common mistakes:**
 * - Storing only the first name, then struggling to build the full name.
 * - Storing the full name string *and* the object (duplicated state).
 * - Comparing objects by value. Here `selected === president` works because both are the same reference.
 *
 * **Alternatives:** Store only the selected *id or index* and look the object up: the smallest possible state.
 */
