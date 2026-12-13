/*
 * 84-LapStopwatch  ·  Build a stopwatch with laps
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
import './LapStopwatch.css';

export function formatTime(ms) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const centis = Math.floor((ms % 1000) / 10);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(minutes)}:${pad(seconds)}.${pad(centis)}`;
}

function LapStopwatch() {
  // TODO 84-LapStopwatch: elapsed / isRunning / laps state; startTimeRef + intervalRef; start, stop, lap, reset;
  //              memoized lap stats; cleanup on unmount.
  const elapsed = 0;
  const isRunning = false;
  const laps = [];
  const start = () => {};
  const stop = () => {};
  const lap = () => {};
  const reset = () => {};
  const stats = null;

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
            className={
              stats && i === stats.fastest
                ? 'LapStopwatch__fastest'
                : stats && i === stats.slowest
                  ? 'LapStopwatch__slowest'
                  : ''
            }
          >
            Lap {i + 1}: {formatTime(ms)}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default LapStopwatch;
