/*
 * 35-Tasks  ·  Add tasks to the list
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
import './Tasks.css';

function Tasks() {
	// TODO 35-Tasks: input text state + tasks array state + an add handler (immutable!)

	return (
		<div className="Tasks">
			<h3>Tasks:</h3>
			<p>Make a Todo list (add only):</p>
			<input placeholder="Your task..." /> <button>Add task</button>
		</div>
	);
}

export default Tasks;
