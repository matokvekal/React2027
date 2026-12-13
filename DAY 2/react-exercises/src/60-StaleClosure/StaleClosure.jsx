/*
 * 60-StaleClosure  ·  Fix the counter and auto-save stuck on old values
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
      // TODO 60-StaleClosure (A): this callback always sees count = 0 (stale closure)
      setCount(count + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <p>
      A) Auto counter: <strong data-testid="auto-count">{count}</strong>
    </p>
  );
}

function AutoSave() {
  const [text, setText] = useState('');
  const [saved, setSaved] = useState('(nothing yet)');

  // TODO 60-StaleClosure (B): the interval always saves the text from the FIRST render
  useEffect(() => {
    const id = setInterval(() => {
      setSaved(text === '' ? '(empty)' : text);
    }, 2000);
    return () => clearInterval(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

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
