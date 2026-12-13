/*
 * 35-Tasks  ·  Add tasks to the list   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Add items to an array in state immutably, using a controlled input and a form.
 * Concepts: array state, adding immutably, controlled input, form submit
 *
 * Task:
 *   1. Keep the input text in state (controlled input).
 *   2. Keep the tasks in an array state. Each task is '{ id, text }'.
 *   3. On "Add task" (button click or Enter), add a new task with '[...tasks, newTask]'. Ignore empty or whitespace-only text, then clear the input.
 *   4. Render the tasks as a list, using the task 'id' as the key.
 *
 * Expected result:
 *   - Typing "Buy milk" and pressing Enter (or the button) adds it to the list and clears the input.
 *   - Empty input does not add anything.
 *   - The tasks keep their order (oldest first).
 */
import { useState } from 'react';
import './Tasks.css';
function Tasks() {
	const [text, setText] = useState('');
	const [tasks, setTasks] = useState([]);

	const handleSubmit = (event) => {
		event.preventDefault();
		if (text.trim() === '') return;
		const newTask = { id: Date.now(), text: text };
		setTasks([...tasks, newTask]);
		setText('');
	};

	return (
		<div className="Tasks">
			<h3>Tasks:</h3>
			<p>Make a Todo list (add only):</p>
			<form onSubmit={handleSubmit}>
				<input placeholder="Your task..." value={text} onChange={(event) => setText(event.target.value)} />{' '}
				<button type="submit">Add task</button>
			</form>
			<ol>
				{tasks.map((task) => (
					<li key={task.id}>{task.text}</li>
				))}
			</ol>
		</div>
	);
}

export default Tasks;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #7):** A static input and button. There is no state.
 *
 * **Solution:** `text` and `tasks` states. On form submit: `preventDefault`, ignore empty text (`text.trim() === ''`), `setTasks([...tasks, { id: Date.now(), text }])`, then `setText('')`.
 *
 * **React concepts:** Immutable array updates (spread creates a *new* array, so React sees a change). Wrapping the input in a `<form>` gives Enter-to-submit for free.
 *
 * **Common mistakes:**
 * - `tasks.push(...)` then `setTasks(tasks)`: the same reference, so React skips the render (see 40-ImmutableTodos).
 * - Using the text as the key when duplicates are allowed.
 * - Forgetting `preventDefault`, which reloads the page.
 *
 * **Alternatives:** Prepend instead: `[newTask, ...tasks]`. An incrementing id counter. Uncontrolled input with `FormData`.
 */
