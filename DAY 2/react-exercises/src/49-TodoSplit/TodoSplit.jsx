/*
 * 49-TodoSplit  ·  Split the todo list into small components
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

// TODO 49-TodoSplit: split into TodoForm, TodoList and TodoItem (same behavior)
function TodoSplit() {
  const [todos, setTodos] = useState(INITIAL);
  const [text, setText] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (text.trim() === '') return;
    setTodos([...todos, { id: Date.now(), text, done: false }]);
    setText('');
  };

  const remaining = todos.filter((todo) => !todo.done).length;

  return (
    <div className="TodoSplit">
      <form onSubmit={handleSubmit}>
        <input value={text} onChange={(event) => setText(event.target.value)} placeholder="What needs doing?" />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              className={todo.done ? 'TodoSplit__done' : ''}
              onClick={() =>
                setTodos(todos.map((t) => (t.id === todo.id ? { ...t, done: !t.done } : t)))
              }
            >
              {todo.text}
            </span>
            <button type="button" onClick={() => setTodos(todos.filter((t) => t.id !== todo.id))}>
              ✕
            </button>
          </li>
        ))}
      </ul>
      <small data-testid="remaining">{remaining} left</small>
    </div>
  );
}

export default TodoSplit;
