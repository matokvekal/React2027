/*
 * 54-DocumentTitle  ·  Show the counter in the browser tab title   ✅ SOLUTION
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
import { useEffect } from 'react';
import './DocumentTitle.css';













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

function TitleCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const previous = document.title;
    document.title = `Clicked ${count} times`;
    return () => {
      document.title = previous;
    };
  }, [count]);

  return (
    <button type="button" onClick={() => setCount((c) => c + 1)}>
      Clicked {count} times
    </button>
  );
}


export default DocumentTitle;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** Writing to `document.title` in the render body is a side effect. It runs on every render (twice in StrictMode), it isn't tied to the component's lifetime, and it is never undone.
 *
 * **Solution:**
 * `useEffect(() => { const previous = document.title; document.title = `Clicked ${count} times`; return () => { document.title = previous; }; }, [count]);`
 *
 * **React concepts:** Effects synchronise a component with an external system *after* the commit. The dependency array says when to re-sync. The cleanup runs before the next effect and on unmount.
 *
 * **Common mistakes:**
 * - No dependency array: it runs after every render (here harmless, but wasteful).
 * - `[]`: the title is stuck at "Clicked 0 times".
 * - Forgetting the cleanup: the title leaks after unmount.
 *
 * **Alternatives:** In React 19 you can render `<title>` in JSX. React hoists it into `<head>`, and it is removed on unmount. That is a great follow-up demo.
 */
