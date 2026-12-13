/*
 * 50-RerenderDemo  ·  Stop the children from re-rendering   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Learn exactly what triggers a render, see that a parent render re-renders all its children, and fix it by moving state down.
 * Concepts: render triggers, parent re-renders children, state colocation, React DevTools highlight updates
 *
 * Task:
 *   1. Open the console, and if you have it, React DevTools → ⚙ → "Highlight updates when components render".
 *   2. Type in the search box. Every keystroke re-renders 'Header', 'Counter' and 'ExpensiveFooter', although only the search box changed. (Each one logs '[50-RerenderDemo] render …'.)
 *   3. Fix it without memo: move the 'query' state down into a new 'SearchBox' component. That component owns its input and the "You typed" line.
 *   4. Click "+1": which components render now, and why?
 *
 * Expected result:
 *   - Typing logs only '[50-RerenderDemo] render SearchBox'.
 *   - Clicking "+1" still re-renders the parent and its children, which is expected: the parent state changed.
 */
import { useState } from 'react';
import './RerenderDemo.css';

function Header() {
  console.log('[50-RerenderDemo] render Header');
  return <h4 className="RerenderDemo__header">Re-render playground</h4>;
}

function Counter({ count }) {
  console.log('[50-RerenderDemo] render Counter');
  return <div>Count: {count}</div>;
}

function ExpensiveFooter() {
  console.log('[50-RerenderDemo] render ExpensiveFooter');
  return <footer className="RerenderDemo__footer">I never change, but do I re-render?</footer>;
}


function RerenderDemo() {
  const [count, setCount] = useState(0);
  console.log('[50-RerenderDemo] render RerenderDemo (parent)');

  return (
    <div className="RerenderDemo">
      <Header />
      <SearchBox />
      <Counter count={count} />
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        +1
      </button>
      <ExpensiveFooter />
    </div>
  );
}

function SearchBox() {
  const [query, setQuery] = useState('');
  console.log('[50-RerenderDemo] render SearchBox');
  return (
    <>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Type here…" />
      <p>You typed: {query}</p>
    </>
  );
}


export default RerenderDemo;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The `query` state lives in the parent. Every keystroke re-renders the parent, and therefore every child, including the unrelated (and "expensive") ones.
 *
 * **Solution:** **Colocate** the state: move `query` and the input into a `SearchBox` component. Now typing only re-renders `SearchBox`.
 *
 * **React concepts:** A component renders when (1) its state changes, (2) its parent renders, or (3) a context it uses changes. Props changing is *not* a separate trigger: the child renders because its parent rendered. Moving state down is the cheapest optimization, and it needs no memo.
 *
 * **Common mistakes:**
 * - Assuming that "props didn't change" means "no render". Without `memo`, children always render with their parent.
 * - Reaching for `React.memo` first instead of restructuring.
 * - Confusing *render* (calling the function) with *DOM update* (commit). React only touches the DOM for real differences.
 *
 * **Alternatives:** Pass the static parts as `children` to a stateful wrapper: those elements are created by the grandparent, so they do not re-render. Or `React.memo` (73-MemoChild).
 */
