/*
 * 83-PersistentTodos  ·  Build a todo app that survives a reload   ✅ SOLUTION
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
import { useEffect } from 'react';
import styles from './PersistentTodos.module.css';





function PersistentTodos() {
  const [todos, setTodos] = useLocalStorage('ex069:todos', []);
  const [filter, setFilter] = useState('all');

  const addTodo = (text) => setTodos([...todos, { id: Date.now(), text, done: false }]);
  const toggleTodo = (id) => setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));
  const renameTodo = (id, text) => setTodos(todos.map((t) => (t.id === id ? { ...t, text } : t)));
  const clearCompleted = () => setTodos(todos.filter((t) => !t.done));

  let visibleTodos = todos;
  if (filter === 'active') visibleTodos = todos.filter((t) => !t.done);
  if (filter === 'done') visibleTodos = todos.filter((t) => t.done);
  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className={styles.app}>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={visibleTodos} onToggle={toggleTodo} onDelete={deleteTodo} onRename={renameTodo} />
      <FilterBar filter={filter} onChange={setFilter} remaining={remaining} onClearCompleted={clearCompleted} />
    </div>
  );
}

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored === null ? initialValue : JSON.parse(stored);
    } catch {
      return initialValue;
    }
  });
  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');
  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText('');
  };
  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="What needs to be done?"
        data-testid="todo-input"
      />
      <button type="submit">Add</button>
    </form>
  );
}

function FilterBar({ filter, onChange, remaining, onClearCompleted }) {
  return (
    <div className={styles.filters}>
      <span data-testid="remaining">
        {remaining} {remaining === 1 ? 'item' : 'items'} left
      </span>
      <div>
        {['all', 'active', 'done'].map((name) => (
          <button
            key={name}
            type="button"
            className={filter === name ? styles.activeFilter : ''}
            onClick={() => onChange(name)}
            data-testid={`filter-${name}`}
          >
            {name}
          </button>
        ))}
      </div>
      <button type="button" onClick={onClearCompleted}>
        Clear completed
      </button>
    </div>
  );
}

function TodoItem({ todo, onToggle, onDelete, onRename }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const save = () => {
    const trimmed = draft.trim();
    if (trimmed) onRename(todo.id, trimmed);
    else setDraft(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') save();
    if (event.key === 'Escape') {
      setDraft(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <li className={styles.item}>
      <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} aria-label={`toggle ${todo.text}`} />
      {isEditing ? (
        <input
          className={styles.edit}
          value={draft}
          autoFocus
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={save}
        />
      ) : (
        <span className={todo.done ? styles.done : ''} onDoubleClick={() => setIsEditing(true)}>
          {todo.text}
        </span>
      )}
      <button type="button" className={styles.delete} onClick={() => onDelete(todo.id)} aria-label={`delete ${todo.text}`}>
        ✕
      </button>
    </li>
  );
}

function TodoList({ todos, onToggle, onDelete, onRename }) {
  if (todos.length === 0) return <p className={styles.empty}>Nothing here.</p>;
  return (
    <ul className={styles.list} data-testid="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} onRename={onRename} />
      ))}
    </ul>
  );
}


export default PersistentTodos;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** A skeleton. This exercise combines sections 4–6 and 13.
 *
 * **Solution highlights:**
 * - A `useLocalStorage` hook with a lazy initializer and a write-back effect
 * - `PersistentTodos` owns `todos` and `filter` and passes intent callbacks (`onAdd`, `onToggle`, `onDelete`, `onRename`)
 * - `TodoItem` owns its local editing state (`isEditing`, `draft`): state colocation
 * - `visibleTodos` and `remaining` are derived during render
 *
 * **React concepts:** Lifting state up vs colocating it. Immutable updates. Custom hooks. Keyboard events (`onKeyDown`). Controlled inputs with `autoFocus` for the edit mode.
 *
 * **Common mistakes:**
 * - Storing `visibleTodos` in state.
 * - Saving to localStorage in every handler instead of in one place.
 * - Using the index as the key: editing state jumps between items after a delete.
 * - Losing an edit on blur. Decide on a behavior and implement it consistently (here: blur saves).
 *
 * **Alternatives:** `useReducer` for the todo actions (45-TaskBoard). Context to avoid prop drilling (Day 3).
 */
