/*
 * 59-WindowListeners  ·  Remove the window listeners on unmount   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Subscribe to browser events in an effect, and unsubscribe in the cleanup so nothing leaks after unmount.
 * Concepts: effect cleanup, subscriptions, memory leaks, StrictMode remount
 *
 * Task:
 *   1. 'MouseTracker' subscribes to 'mousemove' and 'resize' on 'window'. It uses the provided wrappers 'addWindowListener' and 'removeWindowListener', which work like 'window.addEventListener' but also count the listeners.
 *   2. Tick and untick "Show tracker" a few times. The "active window listeners" counter keeps growing, because the listeners are never removed. (StrictMode already doubles them on the first mount!)
 *   3. Return a cleanup function from the effect that removes both listeners. Use the same handler references.
 *
 * Expected result:
 *   - While the tracker is shown: 2 active listeners. After hiding it: 0.
 *   - The mouse position and window size still update while the tracker is shown.
 */
import { useEffect, useState } from 'react';
import { addWindowListener, removeWindowListener, useActiveListenerCount } from './windowListeners.js';
import './WindowListeners.css';





















function WindowListeners() {
  const [show, setShow] = useState(false);
  const activeListeners = useActiveListenerCount();

  return (
    <div className="WindowListeners">
      <label>
        <input type="checkbox" checked={show} onChange={(event) => setShow(event.target.checked)} data-testid="show" /> Show
        tracker
      </label>
      <div className="WindowListeners__count">
        Active window listeners: <strong data-testid="listener-count">{activeListeners}</strong>
      </div>
      {show && <MouseTracker />}
    </div>
  );
}

function MouseTracker() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleMove = (event) => setPosition({ x: event.clientX, y: event.clientY });
    const handleResize = () => setWidth(window.innerWidth);

    addWindowListener('mousemove', handleMove);
    addWindowListener('resize', handleResize);

    return () => {
      removeWindowListener('mousemove', handleMove);
      removeWindowListener('resize', handleResize);
    };
  }, []);

  return (
    <p className="WindowListeners__tracker">
      Mouse: {position.x}, {position.y} · Window width: {width}px
    </p>
  );
}


export default WindowListeners;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The effect subscribes but never unsubscribes. Each mount adds 2 more listeners, which keep running and calling `setState` on an unmounted component. StrictMode's mount → unmount → mount makes the leak visible immediately (4 listeners).
 *
 * **Solution:** `return () => { removeWindowListener('mousemove', handleMove); removeWindowListener('resize', handleResize); };`. It must use the **same function references** that were added.
 *
 * **React concepts:** Effect lifecycle: setup → cleanup → setup… and cleanup on unmount. Every subscription (listeners, sockets, timers, observers) needs its own cleanup.
 *
 * **Common mistakes:**
 * - Removing a *different* arrow function: `removeEventListener('x', () => …)` removes nothing.
 * - Defining the handlers outside the effect without dependencies, which captures stale values.
 * - Assuming StrictMode "breaks" the code. It only reveals the missing cleanup.
 *
 * **Alternatives:** `AbortController` for event listeners: `window.addEventListener('resize', h, { signal })`, and then `controller.abort()` in the cleanup removes all of them at once.
 */
