/*
 * 29-President  ·  Click a president → show his full name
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
	// TODO 29-President: store the selected president

	return (
		<div className="President">
			<p>When clicking on a president, display his <strong>full</strong> name below.</p>
			<div className="president-list">
				{presidents.map((president, index) => {
					return <img key={index} src={president.image} alt="" />
				})}
			</div>
			<div>
				<strong>You selected: </strong> Full name here
			</div>
		</div>
	);
}

export default President;
