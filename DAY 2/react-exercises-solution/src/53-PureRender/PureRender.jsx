/*
 * 53-PureRender  ·  Make the render pure   ✅ SOLUTION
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

function Cup({ guest }) {
  return <li>Tea cup for guest #{guest}</li>;
}





function PureRender() {
  const [, forceRender] = useState(0);
  return (
    <div className="PureRender">
      <ul data-testid="cups">
        <Cup guest={1} />
        <Cup guest={2} />
        <Cup guest={3} />
      </ul>
      <button type="button" onClick={() => forceRender((n) => n + 1)}>
        Re-render
      </button>
    </div>
  );
}

export default PureRender;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** `Cup` changes a module-level variable while rendering. Rendering is not guaranteed to happen once: StrictMode renders twice in development, and concurrent rendering can restart a render. So the output depends on *how many times* React called the function.
 *
 * **Solution:** Make the output depend only on props and state: `function Cup({ guest })` and render `<Cup guest={1} />`, `<Cup guest={2} />`, `<Cup guest={3} />`.
 *
 * **React concepts:** A component must be a pure function of its inputs (props, state, context). StrictMode double-invokes render functions, initializers and reducers in development only, so impurity becomes visible.
 *
 * **Common mistakes:**
 * - "Fixing" it by removing `<StrictMode>`: the bug is still there, just hidden.
 * - Mutating props, or arrays created outside the component, during render.
 * - Doing side effects such as logging analytics or fetching during render: use events or effects.
 *
 * **Alternatives:** Local mutation is fine: creating and mutating an array *inside* the same render is pure.
 */
