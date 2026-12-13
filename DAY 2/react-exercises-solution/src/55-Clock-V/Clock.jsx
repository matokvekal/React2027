/*
 * 55-Clock  ·  Show a live clock that ticks every second   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Start an interval once when the component mounts, and stop it in the cleanup when it unmounts.
 * Concepts: useEffect, setInterval, cleanup, empty dependency array
 *
 * Task:
 *   1. Keep the current time ('new Date()') in state.
 *   2. In a 'useEffect' with '[]', start 'setInterval' that updates the time every 1000 ms.
 *   3. Return a cleanup function that calls 'clearInterval'.
 *
 * Expected result:
 *   - The clock ticks every second. Pressing ↺ does not make it tick faster (no leaked intervals).
 */
import { useEffect, useState } from 'react';
import './Clock.css';
function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="Clock">
      <div className="Clock__time">{time.toLocaleTimeString()}</div>
      <div className="Clock__date">{time.toLocaleDateString()}</div>
    </div>
  );
}

export default Clock;

/*
 * ===== TEACHER NOTES =====
 * **Solution:** `useEffect(() => { const id = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(id); }, [])`.
 *
 * **React concepts:** `[]` = start the interval once, after the first render. The cleanup stops it when the component unmounts
 * (press ↺ or hide the box). Without the cleanup, every mount adds another interval (StrictMode mounts twice → 2 intervals!).
 *
 * **Common mistakes:**
 * - `setInterval` directly in the component body: a new interval on EVERY render.
 * - No cleanup: the interval keeps running after unmount.
 */
