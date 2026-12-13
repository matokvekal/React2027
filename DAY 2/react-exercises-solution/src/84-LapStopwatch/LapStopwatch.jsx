/*
 * 84-LapStopwatch  ·  Build a stopwatch with laps   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Build an accurate stopwatch: the time comes from timestamps, not from counting ticks. Add laps with derived statistics.
 * Concepts: useRef for timers and timestamps, effect cleanup on unmount, functional updates, useMemo, derived display
 *
 * Task:
 *   1. Store the timing data in refs: 'startTimeRef' (Date.now() when started) and 'intervalRef'. Keep 'elapsed' (ms) and 'isRunning' in state.
 *   2. Start: remember the start time minus the elapsed time, then tick every 50 ms with 'setElapsed(Date.now() - startTimeRef.current)'. Stop: clear the interval. Reset: stop and clear the elapsed time and the laps.
 *   3. Lap: append the split (time since the previous lap) to a 'laps' array with a functional update.
 *   4. With 'useMemo', compute the fastest and slowest lap indexes and the average. Highlight the fastest (green) and the slowest (red) when there are at least 2 laps.
 *   5. Clear the interval when the component unmounts.
 *   6. Format the time as 'mm:ss.cc'.
 *
 * Expected result:
 *   - The display runs smoothly. Stop/Start continues from the same time, and the time does not drift.
 *   - Laps list the split times. The fastest is green and the slowest is red.
 *   - Reset returns to 00:00.00 with no laps.
 */
import { useState } from 'react';
import { useEffect, useMemo, useRef } from 'react';
import './LapStopwatch.css';

export function formatTime(ms) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const centis = Math.floor((ms % 1000) / 10);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(minutes)}:${pad(seconds)}.${pad(centis)}`;
}
function LapStopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const startTimeRef = useRef(0);
  const intervalRef = useRef(null);
  const lastLapAtRef = useRef(0);

  useEffect(() => {
    return () => clearInterval(intervalRef.current); // stop the timer on unmount
  }, []);

  const start = () => {
    if (intervalRef.current) return;
    startTimeRef.current = Date.now() - elapsed;
    intervalRef.current = setInterval(() => setElapsed(Date.now() - startTimeRef.current), 50);
    setIsRunning(true);
  };

  const stop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setElapsed(Date.now() - startTimeRef.current);
    setIsRunning(false);
  };

  const lap = () => {
    const now = Date.now() - startTimeRef.current;
    const split = now - lastLapAtRef.current;
    lastLapAtRef.current = now;
    setLaps((prev) => [...prev, split]);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    lastLapAtRef.current = 0;
    setIsRunning(false);
    setElapsed(0);
    setLaps([]);
  };

  const stats = useMemo(() => {
    if (laps.length < 2) return null;
    const fastest = laps.indexOf(Math.min(...laps));
    const slowest = laps.indexOf(Math.max(...laps));
    const average = laps.reduce((sum, ms) => sum + ms, 0) / laps.length;
    return { fastest, slowest, average };
  }, [laps]);

  const lapClass = (i) => {
    if (!stats) return '';
    if (i === stats.fastest) return 'LapStopwatch__fastest';
    if (i === stats.slowest) return 'LapStopwatch__slowest';
    return '';
  };

  return (
    <div className="LapStopwatch">
      <div className="LapStopwatch__display" data-testid="display">
        {formatTime(elapsed)}
      </div>
      <div className="LapStopwatch__buttons">
        {isRunning ? (
          <button type="button" onClick={stop}>
            Stop
          </button>
        ) : (
          <button type="button" onClick={start}>
            Start
          </button>
        )}
        <button type="button" onClick={lap} disabled={!isRunning}>
          Lap
        </button>
        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>
      {stats && <div className="LapStopwatch__avg">Average lap: {formatTime(stats.average)}</div>}
      <ol className="LapStopwatch__laps" data-testid="laps">
        {laps.map((ms, i) => (
          <li
            key={i}
            className={lapClass(i)}
          >
            Lap {i + 1}: {formatTime(ms)}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default LapStopwatch;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** A skeleton. Counting ticks (`+50 ms` per interval) drifts, because timers are not precise and background tabs throttle them.
 *
 * **Solution highlights:**
 * - `startTimeRef.current = Date.now() - elapsed` on start, so resuming continues seamlessly
 * - Each tick computes `Date.now() - startTimeRef.current`, so the time is always accurate
 * - `intervalRef` holds the id, and an effect with `[]` clears it on unmount
 * - Laps store the split durations. `useMemo` computes the fastest, slowest and average.
 *
 * **React concepts:** Refs for mutable, non-rendering values (timer ids, timestamps). State for what is displayed. Derived statistics. Cleanup on unmount.
 *
 * **Common mistakes:**
 * - `setElapsed(elapsed + 50)`: a stale closure, plus drift.
 * - Starting several intervals with repeated Start clicks (guard with `if (intervalRef.current) return`).
 * - Storing the formatted string in state.
 * - Computing the lap duration from the *total* instead of from the previous lap.
 *
 * **Alternatives:** `requestAnimationFrame` for display updates. `performance.now()` for monotonic time. An effect keyed on `isRunning` (58-Timer style).
 */
