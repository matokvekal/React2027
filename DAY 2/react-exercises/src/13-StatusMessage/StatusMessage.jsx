/*
 * 13-StatusMessage  ·  Render a different message for each status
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
  // TODO 13-StatusMessage:
  //  - "hidden"  → render nothing
  //  - "loading" → <p className="StatusMessage__loading">Loading…</p>
  //  - "error"   → <p className="StatusMessage__error">Something went wrong</p>
  //  - "success" → the markup below, and fix the "0" bug in the && expression
  return (
    <div className="StatusMessage__success">
      <p>All good ✔</p>
      {count && <p>You have {count} new messages</p>}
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
