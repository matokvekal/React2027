/*
 * 83-PersistentTodos  ·  Build a todo app that survives a reload
 * ------------------------------------------------------------------
 * What we learn: Build a complete small app: components that talk through props and callbacks, state persisted in localStorage, and filtered views derived from state.
 * Concepts: custom hook (useLocalStorage), immutable updates, lifting state up, derived state, composition
 *
 * Task:
 *   1. Keep the todos in a 'useLocalStorage("ex069:todos", [])' hook (write it in this file), so they survive a reload.
 *   2. Split the UI into 'TodoForm' (owns its input), 'FilterBar', 'TodoList' and 'TodoItem'. The todos and the filter live in 'PersistentTodos'.
 *   3. Features: add (trimmed, non-empty), toggle done, delete, edit on double-click (Enter saves, Escape cancels), and "Clear completed".
 *   4. Filter: All / Active / Done. The visible list and the "N items left" counter are derived, not stored.
 *   5. All updates must be immutable ('map', 'filter', spread).
 *
 * Expected result:
 *   - Todos and their done state survive a page reload.
 *   - Filters switch instantly. "N items left" is always correct.
 *   - "Clear completed" removes only the done items.
 */
import { useState } from 'react';
import styles from './PersistentTodos.module.css';

// TODO 83-PersistentTodos: build the app. Suggested structure:
//   useLocalStorage(key, initial)   — like 80-LocalStorageDemo
//   TodoForm({ onAdd })
//   FilterBar({ filter, onChange, remaining, onClearCompleted })
//   TodoList({ todos, onToggle, onDelete, onRename }) → TodoItem (double-click to edit)
function PersistentTodos() {
  const [text, setText] = useState('');
  return (
    <div className={styles.app}>
      <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
        <input value={text} onChange={(event) => setText(event.target.value)} placeholder="What needs to be done?" />
        <button type="submit">Add</button>
      </form>
      <p className={styles.empty}>Your todos will appear here.</p>
    </div>
  );
}

export default PersistentTodos;
