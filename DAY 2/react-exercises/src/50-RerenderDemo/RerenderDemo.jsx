/*
 * 50-RerenderDemo  ·  Stop the children from re-rendering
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

// TODO 50-RerenderDemo: move the `query` state and the input into a new SearchBox component
function RerenderDemo() {
  const [count, setCount] = useState(0);
  const [query, setQuery] = useState('');
  console.log('[50-RerenderDemo] render RerenderDemo (parent)');

  return (
    <div className="RerenderDemo">
      <Header />
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Type here…" />
      <p>You typed: {query}</p>
      <Counter count={count} />
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        +1
      </button>
      <ExpensiveFooter />
    </div>
  );
}

export default RerenderDemo;
