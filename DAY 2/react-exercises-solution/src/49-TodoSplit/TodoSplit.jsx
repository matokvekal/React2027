/*
 * 49-TodoSplit  ·  Split the todo list into small components   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Refactor one large component into small focused components, and decide which state stays in the parent and which moves down.
 * Concepts: component decomposition, props and callbacks, where state should live
 *
 * Task:
 *   1. 'TodoSplit' works, but it is one big component. This is a refactor: the behavior must not change.
 *   2. Extract 'TodoForm({ onAdd })'. It owns the input text state (nobody else needs it) and calls 'onAdd(text)'.
 *   3. Extract 'TodoList({ todos, onToggle, onDelete })' and 'TodoItem({ todo, onToggle, onDelete })'.
 *   4. The 'todos' array stays in 'TodoSplit', because the list and the counter both need it.
 *
 * Expected result:
 *   - It behaves exactly as before: add, toggle (click the text), delete, and the "N left" counter.
 *   - 'TodoSplit' itself is short. Only it knows about 'setTodos'.
 */
import { useState } from 'react';
import './TodoSplit.css';

const INITIAL = [
  { id: 1, text: 'Split this component', done: false },
  { id: 2, text: 'Keep the behavior', done: false },
];


function TodoSplit() {
  const [todos, setTodos] = useState(INITIAL);

  const addTodo = (text) => setTodos([...todos, { id: Date.now(), text, done: false }]);
  const toggleTodo = (id) => setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const remaining = todos.filter((todo) => !todo.done).length;

  return (
    <div className="TodoSplit">
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      <small data-testid="remaining">{remaining} left</small>
    </div>
  );
}

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (text.trim() === '') return;
    onAdd(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={text} onChange={(event) => setText(event.target.value)} placeholder="What needs doing?" />
      <button type="submit">Add</button>
    </form>
  );
}

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li>
      <span className={todo.done ? 'TodoSplit__done' : ''} onClick={() => onToggle(todo.id)}>
        {todo.text}
      </span>
      <button type="button" onClick={() => onDelete(todo.id)}>
        ✕
      </button>
    </li>
  );
}

function TodoList({ todos, onToggle, onDelete }) {
  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}


export default TodoSplit;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** One component does everything: input state, list rendering, item rendering and data updates. It is hard to read and reuse.
 *
 * **Solution:** `TodoForm` owns `text` (state *colocation*). `TodoList` and `TodoItem` are presentational and receive data and callbacks. `TodoSplit` keeps `todos` and the update functions.
 *
 * **React concepts:** Keep state as close as possible to where it is used, but high enough to be shared. Props down, callbacks up. Small components make re-render boundaries visible (50-RerenderDemo).
 *
 * **Common mistakes:**
 * - Lifting *everything* to the top (including the input text), which makes the whole list re-render on every keystroke.
 * - Passing `setTodos` down instead of intent-revealing callbacks (`onToggle`, `onDelete`).
 * - Defining child components inside the parent function.
 *
 * **Alternatives:** Put each component in its own file. `useReducer` for the todo actions (45-TaskBoard).
 */
