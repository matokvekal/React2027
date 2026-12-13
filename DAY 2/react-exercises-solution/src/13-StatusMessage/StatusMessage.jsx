/*
 * 13-StatusMessage  ·  Render a different message for each status   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Choose what to render based on props, using an early return, a ternary and '&&'. Avoid the famous "0" bug.
 * Concepts: conditional rendering, && pitfalls with 0, early return
 *
 * Task:
 *   1. If 'status' is '"hidden"', render nothing ('return null').
 *   2. If 'status' is '"loading"', render the "Loading…" paragraph. If it is '"error"', render the red error paragraph.
 *   3. For '"success"', show "All good ✔". Then show "You have N new messages" only if 'count > 0'.
 *   4. Bug: the current code uses 'count && …'. Look at the box with 'count={0}': a stray 0 appears on screen. Fix it.
 *
 * Expected result:
 *   - You see 4 messages: "Loading…", the red error, "All good ✔ / You have 3 new messages", and "All good ✔" alone (no 0).
 *   - The "hidden" message renders no element at all.
 */
import './StatusMessage.css';

function StatusMessage({ status, count }) {
  if (status === 'hidden') return null;

  if (status === 'loading') return <p className="StatusMessage__loading">Loading…</p>;

  if (status === 'error') return <p className="StatusMessage__error">Something went wrong</p>;

  return (
    <div className="StatusMessage__success">
      <p>All good ✔</p>
      {count > 0 && <p>You have {count} new messages</p>}
    </div>
  );
}
function StatusMessageExercise() {
  return (
    <div className="StatusMessage__grid">
      <StatusMessage status="loading" />
      <StatusMessage status="error" />
      <StatusMessage status="success" count={3} />
      <StatusMessage status="success" count={0} />
      <StatusMessage status="hidden" />
    </div>
  );
}

export default StatusMessageExercise;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** Every status renders the same paragraph, the hidden one is visible, and `{count && …}` renders the number `0` when count is 0.
 *
 * **Solution:** An early `return null` for hidden, `if` returns or a ternary for loading and error, and `{count > 0 && <p>…</p>}`.
 *
 * **React concepts:** JSX renders numbers (including 0) but skips `false`, `null`, `undefined` and `true`. A component may return `null` to render nothing.
 *
 * **Common mistakes:**
 * - `count && <X/>` when count can be 0. Use `count > 0 &&` or `Boolean(count) &&`.
 * - Deep nested ternaries: prefer early returns or a lookup object.
 * - Using `if` inside JSX braces: it is a statement, not allowed.
 *
 * **Alternatives:** A lookup object: `const views = { loading: <p>…</p>, error: <p>…</p> }; return views[status]`. Or a `switch` before the return.
 */
