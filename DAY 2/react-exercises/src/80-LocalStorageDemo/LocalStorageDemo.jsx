/*
 * 80-LocalStorageDemo  ·  Write a useLocalStorage hook
 * ------------------------------------------------------------------
 * What we learn: Build 'useLocalStorage(key, initialValue)', a drop-in replacement for 'useState' that survives page reloads.
 * Concepts: lazy state initializer, syncing state to localStorage, JSON parse errors
 *
 * Task:
 *   1. Implement 'useLocalStorage(key, initialValue)' in 'useLocalStorage.js'. It returns '[value, setValue]', just like 'useState'.
 *   2. Read the stored value once, with a lazy initializer 'useState(() => …)'. Parse it with 'JSON.parse'; if the key is missing or the JSON is invalid, use 'initialValue'.
 *   3. Write the value back with 'JSON.stringify' in an effect whenever 'key' or 'value' changes.
 *   4. Test it: change the fields, reload the page, and check that the values are still there. Then try "Corrupt storage" and reload: the hook must not crash.
 *
 * Expected result:
 *   - The name, theme and counter survive a page reload.
 *   - Corrupted JSON in storage falls back to the initial values instead of crashing.
 */
import { useLocalStorage } from './useLocalStorage.js';
import './LocalStorageDemo.css';

function LocalStorageDemo() {
  const [name, setName] = useLocalStorage('ex066:name', '');
  const [theme, setTheme] = useLocalStorage('ex066:theme', 'light');
  const [visits, setVisits] = useLocalStorage('ex066:clicks', 0);

  const corrupt = () => {
    window.localStorage.setItem('ex066:name', '{not valid json');
    window.localStorage.setItem('ex066:clicks', 'NaN?!');
    alert('Storage corrupted. Reload the page: the demo must still work.');
  };

  const clear = () => {
    ['ex066:name', 'ex066:theme', 'ex066:clicks'].forEach((k) => window.localStorage.removeItem(k));
    alert('Storage cleared. Reload the page to see the initial values.');
  };

  return (
    <div className={`LocalStorageDemo LocalStorageDemo--${theme}`}>
      <label>
        Name: <input value={name} onChange={(e) => setName(e.target.value)} data-testid="ls-name" />
      </label>
      <label>
        Theme:{' '}
        <select value={theme} onChange={(e) => setTheme(e.target.value)} data-testid="ls-theme">
          <option value="light">light</option>
          <option value="dark">dark</option>
        </select>
      </label>
      <button type="button" onClick={() => setVisits((v) => v + 1)} data-testid="ls-clicks">
        Clicked {visits} times
      </button>
      <div className="LocalStorageDemo__tools">
        <button type="button" onClick={corrupt}>
          Corrupt storage
        </button>
        <button type="button" onClick={clear}>
          Clear storage
        </button>
      </div>
    </div>
  );
}

export default LocalStorageDemo;
