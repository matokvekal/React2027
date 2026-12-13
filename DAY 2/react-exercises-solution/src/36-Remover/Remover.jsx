/*
 * 36-Remover  ·  Click an item → remove it   ✅ SOLUTION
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

	const [students, setStudents] = useState([
		'Abby Mecoil',
		'Toni Zuck',
		'Peter Hanshfield',
		'Rose Tobernak'
	]);

	const removeStudent = (studentToRemove) => {
		setStudents(students.filter((student) => student !== studentToRemove));
	};

	return (
		<div className="Remover">
			<h3>Remover:</h3>
			<p>Add a delete button for each student to remove it from the list.</p>
			<ul className="Remover__list">
				{students.map((student) => (
					<li key={student}>
						{student}{' '}
						<button type="button" onClick={() => removeStudent(student)}>
							Delete
						</button>
					</li>
				))}
			</ul>
		</div>
	);
}

export default Remover;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #12):** There is no way to delete. The state has no setter, and the list uses the index as key.
 *
 * **Solution:** `const [students, setStudents] = useState([...])` and `setStudents(students.filter((s) => s !== student))`. Use `key={student}`.
 *
 * **React concepts:** `filter` returns a new array, which is immutable removal. With index keys, deleting an item shifts the keys of all the items after it, so React may reuse the wrong DOM and state (demonstrated in 51-KeyedInputs).
 *
 * **Common mistakes:**
 * - `students.splice(index, 1); setStudents(students)`: mutation with the same reference, so no re-render.
 * - `onClick={remove(student)}`: called during render.
 * - Filtering by index when the list may change between render and click.
 *
 * **Alternatives:** Remove by index: `students.filter((_, i) => i !== index)`. Fine for static data, but ids are better.
 */
