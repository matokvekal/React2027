/*
 * 40-ImmutableTodos  ·  Fix add, toggle and remove without mutating
 * ------------------------------------------------------------------
 * What we learn: Fix the three classic array mutation bugs (add, toggle, remove) with spread, 'map' and 'filter'.
 * Concepts: immutability, spread, map, filter, reference equality
 *
 * Task:
 *   1. Try "Add", click a todo to toggle it, and try "✕". The UI does not update, because each handler mutates the existing array and passes the same reference back to React.
 *   2. Fix 'addTodo' with spread: '[...prev, newTodo]'.
 *   3. Fix 'toggleTodo' with 'map'. Return a new object for the changed item: '{ ...todo, done: !todo.done }'.
 *   4. Fix 'removeTodo' with 'filter'.
 *
 * Expected result:
 *   - Adding appends a todo immediately.
 *   - Clicking a todo toggles its strikethrough immediately.
 *   - "✕" removes exactly that todo.
 */
import { useState } from 'react';
import './ImmutableTodos.css';

let nextId = 4;

function ImmutableTodos() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn useState', done: true },
    { id: 2, text: 'Learn immutability', done: false },
    { id: 3, text: 'Drink coffee', done: false },
  ]);

  // TODO 40-ImmutableTodos: all three handlers MUTATE state — rewrite them immutably
  const addTodo = () => {
    todos.push({ id: nextId++, text: `New todo #${nextId}`, done: false });
    setTodos(todos);
  };

  const toggleTodo = (id) => {
    const todo = todos.find((t) => t.id === id);
    todo.done = !todo.done;
    setTodos(todos);
  };

  const removeTodo = (id) => {
    const index = todos.findIndex((t) => t.id === id);
    todos.splice(index, 1);
    setTodos(todos);
  };

  return (
    <div className="ImmutableTodos">
      <button type="button" onClick={addTodo}>
        Add
      </button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              className={todo.done ? 'ImmutableTodos__done' : ''}
              onClick={() => toggleTodo(todo.id)}
              data-testid={`todo-${todo.id}`}
            >
              {todo.text}
            </span>
            <button type="button" aria-label={`Remove ${todo.text}`} onClick={() => removeTodo(todo.id)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ImmutableTodos;
