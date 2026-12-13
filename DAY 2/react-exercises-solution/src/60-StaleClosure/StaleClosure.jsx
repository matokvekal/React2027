/*
 * 60-StaleClosure  ·  Fix the counter and auto-save stuck on old values   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Recognise a stale closure (a callback that keeps seeing an old render's values) and fix it with an updater function or the correct dependencies.
 * Concepts: closures, stale state, updater functions, effect dependencies
 *
 * Task:
 *   1. Part A: the auto-counter starts an interval in an effect with '[]'. It shows 1 and then stops, although the interval keeps firing. Why? Fix it without adding 'count' to the dependencies.
 *   2. Part B: auto-save runs every 2 seconds and "saves" the textarea content, but it always saves the initial empty text. Fix it so it saves the current text.
 *
 * Expected result:
 *   - Part A: the counter increases every second: 1, 2, 3…
 *   - Part B: about 2 seconds after typing, "Last saved" shows the current text.
 */
import { useEffect, useState } from 'react';
import './StaleClosure.css';

function AutoCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => c + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <p>
      A) Auto counter: <strong data-testid="auto-count">{count}</strong>
    </p>
  );
}

function AutoSave() {
  const [text, setText] = useState('');
  const [saved, setSaved] = useState('(nothing yet)');

  useEffect(() => {
    const id = setInterval(() => {
      setSaved(text === '' ? '(empty)' : text);
    }, 2000);
    return () => clearInterval(id);
  }, [text]);

  return (
    <div>
      <p>B) Auto-save every 2 seconds:</p>
      <textarea value={text} onChange={(event) => setText(event.target.value)} rows={2} data-testid="autosave-text" />
      <p>
        Last saved: <em data-testid="saved">{saved}</em>
      </p>
    </div>
  );
}



function StaleClosure() {
  return (
    <div className="StaleClosure">
      <AutoCounter />
      <AutoSave />
    </div>
  );
}

export default StaleClosure;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** A function created during a render "closes over" that render's variables. The effects run once (`[]`), so their callbacks forever see the first render's `count` (0) and `text` ('').
 *
 * **Solution:**
 * - A: `setCount((c) => c + 1)`. The updater receives the latest value, so the callback doesn't need `count` at all.
 * - B: add `[text]` to the dependencies. The effect then restarts with a fresh closure whenever `text` changes. (Side effect: the 2-second timer restarts on each keystroke, which is effectively debounced auto-save.)
 *
 * **React concepts:** Every render has its own props, state and handlers ("snapshots"). Closures plus effects that run once are the source of stale values.
 *
 * **Common mistakes:**
 * - `[count]` for A: it works, but it tears down and restarts the interval every second.
 * - Silencing the exhaustive-deps lint rule.
 * - Using a module-level variable to "share" the latest value.
 *
 * **Alternatives:** Keep the latest value in a ref (`latestText.current = text` in an effect) and read the ref inside the interval. This is the classic "useLatest" pattern, or `useEffectEvent` in React 19.2+.
 */
