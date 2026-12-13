/*
 * 54-DocumentTitle  ·  Show the counter in the browser tab title
 * ------------------------------------------------------------------
 * What we learn: Move a side effect (changing the browser tab title) out of rendering and into 'useEffect', and undo it in the cleanup.
 * Concepts: useEffect, side effects, dependency array, cleanup
 *
 * Task:
 *   1. Tick "Mount the component" and watch the browser tab title.
 *   2. The component sets 'document.title' during render. That is a side effect, and it is never undone: the title stays changed after unmounting.
 *   3. Move it into 'useEffect', with '[count]' as dependencies.
 *   4. Return a cleanup function that restores the previous title.
 *
 * Expected result:
 *   - While mounted, the tab title is "Clicked N times" and follows the counter.
 *   - After un-ticking "Mount the component", the original page title comes back.
 */
import { useState } from 'react';
import './DocumentTitle.css';

function TitleCounter() {
  const [count, setCount] = useState(0);

  // TODO 54-DocumentTitle: this side effect runs during render and is never undone → move it into useEffect + cleanup
  document.title = `Clicked ${count} times`;

  return (
    <button type="button" onClick={() => setCount((c) => c + 1)}>
      Clicked {count} times
    </button>
  );
}

function DocumentTitle() {
  const [mounted, setMounted] = useState(false);
  return (
    <div className="DocumentTitle">
      <label>
        <input type="checkbox" checked={mounted} onChange={(event) => setMounted(event.target.checked)} data-testid="mount" />{' '}
        Mount the component
      </label>
      {mounted && <TitleCounter />}
    </div>
  );
}

export default DocumentTitle;
