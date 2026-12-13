/*
 * 53-PureRender  ·  Make the render pure
 * ------------------------------------------------------------------
 * What we learn: Understand why React renders components twice in development (StrictMode), and how that exposes impure components.
 * Concepts: pure functions, StrictMode double render, no mutation of outside variables during render
 *
 * Task:
 *   1. The app runs inside '<StrictMode>' (see 'src/main.jsx'). In development, React calls every component function twice to find impure code.
 *   2. 'Cup' increments a variable defined outside the component while rendering. Expected guests: #1, #2, #3. You probably see #2, #4, #6, and the numbers keep growing after the ↺ button (top of the box).
 *   3. Make 'Cup' pure: receive the guest number as a prop ('<Cup guest={1} />'), and don't modify the outside variable at all.
 *
 * Expected result:
 *   - The list always shows "Tea cup for guest #1", "#2", "#3", even after the ↺ button (top of the box) and re-renders.
 */
import { useState } from 'react';
import './PureRender.css';

let guestCount = 0;

// TODO 53-PureRender: this component is impure — it changes `guestCount` while rendering
function Cup() {
  guestCount = guestCount + 1;
  return <li>Tea cup for guest #{guestCount}</li>;
}

function PureRender() {
  const [, forceRender] = useState(0);
  return (
    <div className="PureRender">
      <ul data-testid="cups">
        <Cup />
        <Cup />
        <Cup />
      </ul>
      <button type="button" onClick={() => forceRender((n) => n + 1)}>
        Re-render
      </button>
    </div>
  );
}

export default PureRender;
