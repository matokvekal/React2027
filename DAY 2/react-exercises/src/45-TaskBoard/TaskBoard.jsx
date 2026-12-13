/*
 * 45-TaskBoard  ·  Manage the task board with useReducer
 * ------------------------------------------------------------------
 * What we learn: Move scattered state update logic into one pure reducer function, and update the state by dispatching actions.
 * Concepts: useReducer, actions, pure reducer, centralised update logic
 *
 * Task:
 *   1. The UI already dispatches actions: 'added', 'moved', 'deleted' and 'cleared_done'. Look at the buttons in 'TaskBoard'.
 *   2. Implement every 'case' in 'boardReducer(tasks, action)'. Return a new array and never mutate. The reducer must be pure: no 'Date.now()' or 'Math.random()' inside it (the id is created in the handler).
 *   3. 'added' → append '{ id, title, status: "todo" }'. 'moved' → set 'status' of the task with 'action.id'. 'deleted' → remove it. 'cleared_done' → remove all tasks whose status is "done".
 *   4. For an unknown action type, throw an 'Error'.
 *
 * Expected result:
 *   - New tasks appear in "To do".
 *   - "→" moves a task to the next column, and "←" moves it back.
 *   - "✕" deletes a task. "Clear done" empties the Done column.
 */
import { useReducer, useState } from 'react';
import './TaskBoard.css';

const STATUSES = ['todo', 'doing', 'done'];
const TITLES = { todo: 'To do', doing: 'Doing', done: 'Done' };

const initialTasks = [
  { id: 1, title: 'Read the reducer docs', status: 'done' },
  { id: 2, title: 'Write boardReducer', status: 'doing' },
  { id: 3, title: 'Celebrate', status: 'todo' },
];

export function boardReducer(tasks, action) {
  // TODO 45-TaskBoard: implement every case. Return NEW arrays — never mutate `tasks`.
  switch (action.type) {
    case 'added':
    case 'moved':
    case 'deleted':
    case 'cleared_done':
      console.warn(`[45-TaskBoard] action "${action.type}" is not implemented yet`);
      return tasks;
    default:
      return tasks;
  }
}

let nextId = 4;

function TaskBoard() {
  const [tasks, dispatch] = useReducer(boardReducer, initialTasks);
  const [title, setTitle] = useState('');

  const handleAdd = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    dispatch({ type: 'added', id: nextId++, title: title.trim() });
    setTitle('');
  };

  const move = (task, direction) => {
    const index = STATUSES.indexOf(task.status) + direction;
    dispatch({ type: 'moved', id: task.id, status: STATUSES[index] });
  };

  return (
    <div className="TaskBoard">
      <form onSubmit={handleAdd} className="TaskBoard__form">
        <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="New task…" />
        <button type="submit">Add</button>
        <button type="button" onClick={() => dispatch({ type: 'cleared_done' })}>
          Clear done
        </button>
      </form>
      <div className="TaskBoard__columns">
        {STATUSES.map((status, columnIndex) => (
          <div key={status} className="TaskBoard__column" data-testid={`column-${status}`}>
            <h4>{TITLES[status]}</h4>
            {tasks
              .filter((task) => task.status === status)
              .map((task) => (
                <div key={task.id} className="TaskBoard__task">
                  <span>{task.title}</span>
                  <span className="TaskBoard__actions">
                    {columnIndex > 0 && (
                      <button type="button" onClick={() => move(task, -1)} aria-label="Move left">
                        ←
                      </button>
                    )}
                    {columnIndex < STATUSES.length - 1 && (
                      <button type="button" onClick={() => move(task, 1)} aria-label="Move right">
                        →
                      </button>
                    )}
                    <button type="button" onClick={() => dispatch({ type: 'deleted', id: task.id })} aria-label="Delete">
                      ✕
                    </button>
                  </span>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskBoard;
