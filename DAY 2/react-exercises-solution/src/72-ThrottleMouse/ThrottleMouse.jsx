/*
 * 72-ThrottleMouse  ·  Update the mouse position at most every 200 ms   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Limit how often a high-frequency event updates state (throttle). Compare it with debounce.
 * Concepts: throttle vs debounce, timestamps in refs, reducing state updates
 *
 * Task:
 *   1. Move the mouse over the gray area. 'mousemove' fires dozens of times per second, and every event calls 'setPosition', so the component re-renders each time ("state updates" ≈ "events").
 *   2. Throttle the handler: update the state at most once every 200 ms. Keep the time of the last update in a ref ('lastRunRef') and skip events that arrive sooner.
 *   3. Question: what is the difference between throttle and debounce? Which one suits a search box, and which one suits scroll or mouse tracking?
 *
 * Expected result:
 *   - While you move the mouse, "events received" grows fast, but "state updates" grows by at most 5 per second.
 *   - The dot still follows the mouse, just more coarsely.
 */
import { useRef, useState } from 'react';
import './ThrottleMouse.css';

function ThrottleMouse() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [updates, setUpdates] = useState(0);
  const eventsRef = useRef(0);

  const updatePosition = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition({ x: Math.round(event.clientX - rect.left), y: Math.round(event.clientY - rect.top) });
    setUpdates((n) => n + 1);
  };

  const lastRunRef = useRef(0);

  const handleMove = (event) => {
    eventsRef.current += 1;
    const now = Date.now();
    if (now - lastRunRef.current < 200) return;
    lastRunRef.current = now;
    updatePosition(event);
  };

  return (
    <div className="ThrottleMouse">
      <div className="ThrottleMouse__area" onMouseMove={handleMove} data-testid="area">
        <div className="ThrottleMouse__dot" style={{ left: position.x, top: position.y }} />
      </div>
      <div className="ThrottleMouse__stats">
        {/* eslint-disable-next-line react-hooks/refs */}
        <span>events received: <strong data-testid="events">{eventsRef.current}</strong></span>
        <span>state updates: <strong data-testid="updates">{updates}</strong></span>
        <span>
          position: {position.x}, {position.y}
        </span>
      </div>
    </div>
  );
}

export default ThrottleMouse;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** Every mousemove event updates state, which can mean 60–120 renders per second for a value nobody needs that precisely.
 *
 * **Solution:**
 * ```
 * const lastRunRef = useRef(0);
 * const handleMove = (e) => {
 *   eventsRef.current += 1;
 *   const now = Date.now();
 *   if (now - lastRunRef.current < 200) return;
 *   lastRunRef.current = now;
 *   updatePosition(e);
 * };
 * ```
 *
 * **React concepts:** Refs store values that must not trigger renders (timestamps, counters). Throttle **limits the rate** (it runs during the activity), while debounce **waits for silence** (it runs after the activity).
 *
 * **Common mistakes:**
 * - Using `setTimeout` debounce for mouse tracking: nothing updates until the mouse stops.
 * - Storing `lastRun` in state, which creates the extra renders we wanted to avoid.
 * - Losing the last position: a "trailing" call is a nice bonus.
 *
 * **Alternatives:** `requestAnimationFrame` throttling (one update per frame). `lodash.throttle`. CSS transforms that are updated directly through a ref, for zero React renders.
 */
