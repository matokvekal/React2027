/*
 * 40-ImmutableTodos  ·  Fix add, toggle and remove without mutating   ✅ SOLUTION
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

  const addTodo = () => {
    const id = nextId++;
    setTodos((prev) => [...prev, { id, text: `New todo #${id}`, done: false }]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)));
  };

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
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

/*
 * ===== TEACHER NOTES =====
 * **Problem:** `push`, `splice` and `todo.done = …` change the existing array or object. Calling `setTodos(todos)` with the **same reference** makes React bail out (`Object.is(old, new)` is true), so nothing re-renders. And when something else does re-render, the mutated data appears "randomly".
 *
 * **Solution:**
 * - add: `setTodos((prev) => [...prev, newTodo])`
 * - toggle: `setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))`
 * - remove: `setTodos((prev) => prev.filter((t) => t.id !== id))`
 *
 * **React concepts:** React compares state by reference. Immutable updates create new references for everything that changed, and keep the old references for what did not change. Memoization relies on this (section 12).
 *
 * **Common mistakes:**
 * - `const copy = todos; copy.push(x)` is not a copy.
 * - A shallow copy of the array while still mutating the item: `const copy = [...todos]; copy[0].done = true` (the object is shared).
 * - `sort` and `reverse` mutate too.
 *
 * **Alternatives:** ES2023 `toSpliced`, `with`, `toSorted`. The Immer library (`produce`) for deep updates.
 */
