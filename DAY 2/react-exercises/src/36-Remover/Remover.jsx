/*
 * 36-Remover  ·  Click an item → remove it
 * ------------------------------------------------------------------
 * What we learn: Remove an item from array state immutably with 'filter', and understand why the key should not be the index.
 * Concepts: removing from array state, Array.filter, keys
 *
 * Task:
 *   1. The 'students' state has no setter yet. Get the setter from 'useState'.
 *   2. Add a "Delete" button next to every student.
 *   3. Clicking it removes that student with 'filter'. Do not use 'splice'.
 *   4. Replace 'key={index}' with a stable key (the name is unique here).
 *
 * Expected result:
 *   - Every student has a delete button. Clicking it removes exactly that student.
 *   - Deleting all students leaves an empty list.
 */
import {useState} from 'react';
import './Remover.css';

function Remover() {

	// TODO 36-Remover: you will need the setter too
	const [students] = useState([
		'Abby Mecoil',
		'Toni Zuck',
		'Peter Hanshfield',
		'Rose Tobernak'
	]);

	return (
		<div className="Remover">
			<h3>Remover:</h3>
			<p>Add a delete button for each student to remove it from the list.</p>
			<ul className="Remover__list">
				{/* TODO 36-Remover: add a Delete button per student and remove it immutably */}
				{students.map((student, index) => {
					return <li key={index}>{student}</li>;
				})}
			</ul>
		</div>
	);
}

export default Remover;
