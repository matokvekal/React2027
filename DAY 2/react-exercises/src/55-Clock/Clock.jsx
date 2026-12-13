/*
 * 55-Clock  ·  Show a live clock that ticks every second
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
import './Clock.css';

function Clock() {
  // TODO 55-Clock: keep the current time in state, and update it every second with setInterval inside useEffect
  // TODO 55-Clock: return a cleanup function that calls clearInterval
  const time = new Date();

  return (
    <div className="Clock">
      <div className="Clock__time">{time.toLocaleTimeString()}</div>
      <div className="Clock__date">{time.toLocaleDateString()}</div>
    </div>
  );
}

export default Clock;
