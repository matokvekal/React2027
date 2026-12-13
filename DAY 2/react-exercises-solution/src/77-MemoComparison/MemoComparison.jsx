/*
 * 77-MemoComparison  ·  Compare with and without memo   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Measure the real effect of memoization by comparing two identical panels. One stays unoptimized; you optimize the other.
 * Concepts: React Profiler, memo + useCallback + useMemo together, measuring render cost
 *
 * Task:
 *   1. Both panels render 300 rows. Each row is counted, and each panel is wrapped in '<Profiler>', which logs its commit time.
 *   2. Type a few characters in each panel's "Filter label" input, then click "Refresh stats". Compare the rows rendered and the milliseconds.
 *   3. Optimize only 'OptimizedPanel': wrap 'RowOptimized' in 'memo', give it a stable 'onSelect' ('useCallback'), and compute the sorted rows with 'useMemo'.
 *   4. Click "Reset stats", repeat the same typing, and compare again.
 *
 * Expected result:
 *   - Typing in the optimized panel renders 0 rows per keystroke. The unoptimized panel renders all 300 each time.
 *   - The optimized panel's total milliseconds are much lower. Selecting a row still works in both panels.
 */
import { Profiler, useState } from 'react';
import { memo, useCallback, useMemo } from 'react';
import { countRowRender, onRender, readStats, resetStats } from './renderStats.js';
import './MemoComparison.css';

const DATA = Array.from({ length: 300 }, (_, i) => ({ id: i + 1, value: (i * 7919) % 1000 }));

function RowPlain({ row, isSelected, onSelect }) {
  countRowRender('unoptimized');
  return (
    <li className={isSelected ? 'MemoComparison__selected' : ''} onClick={() => onSelect(row.id)}>
      #{row.id} · {row.value}
    </li>
  );
}

function UnoptimizedPanel() {
  const [label, setLabel] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const rows = [...DATA].sort((a, b) => a.value - b.value);

  return (
    <div className="MemoComparison__panel">
      <h4>Unoptimized</h4>
      <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Filter label…" data-testid="label-unoptimized" />
      <small>Label: {label || '—'}</small>
      <ul>
        {rows.map((row) => (
          <RowPlain key={row.id} row={row} isSelected={row.id === selectedId} onSelect={(id) => setSelectedId(id)} />
        ))}
      </ul>
    </div>
  );
}

const RowOptimized = memo(function RowOptimized({ row, isSelected, onSelect }) {
  countRowRender('optimized');
  return (
    <li className={isSelected ? 'MemoComparison__selected' : ''} onClick={() => onSelect(row.id)}>
      #{row.id} · {row.value}
    </li>
  );
});

function OptimizedPanel() {
  const [label, setLabel] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const rows = useMemo(() => [...DATA].sort((a, b) => a.value - b.value), []);
  const handleSelect = useCallback((id) => setSelectedId(id), []);

  return (
    <div className="MemoComparison__panel">
      <h4>Optimized</h4>
      <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Filter label…" data-testid="label-optimized" />
      <small>Label: {label || '—'}</small>
      <ul>
        {rows.map((row) => (
          <RowOptimized key={row.id} row={row} isSelected={row.id === selectedId} onSelect={handleSelect} />
        ))}
      </ul>
    </div>
  );
}
function MemoComparison() {
  const [stats, setStats] = useState(readStats);

  return (
    <div className="MemoComparison">
      <div className="MemoComparison__panels">
        <Profiler id="unoptimized" onRender={onRender}>
          <UnoptimizedPanel />
        </Profiler>
        <Profiler id="optimized" onRender={onRender}>
          <OptimizedPanel />
        </Profiler>
      </div>
      <div className="MemoComparison__stats">
        <button type="button" onClick={() => setStats(readStats())} data-testid="refresh">
          Refresh stats
        </button>
        <button
          type="button"
          onClick={() => {
            resetStats();
            setStats(readStats());
          }}
        >
          Reset stats
        </button>
        <table>
          <thead>
            <tr>
              <th />
              <th>commits</th>
              <th>rows rendered</th>
              <th>total ms</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(stats).map(([panel, s]) => (
              <tr key={panel} data-testid={`stats-${panel}`}>
                <th>{panel}</th>
                <td>{s.commits}</td>
                <td data-testid={`rows-${panel}`}>{s.rows}</td>
                <td>{s.ms.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MemoComparison;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** Two identical panels. Every keystroke in the label input re-renders all 300 rows and re-sorts the data.
 *
 * **Solution (OptimizedPanel only):** `const RowOptimized = memo(function RowOptimized(…))`, `const handleSelect = useCallback((id) => setSelectedId(id), [])`, and `const rows = useMemo(() => [...DATA].sort(...), [])`. Each row receives a primitive `isSelected` instead of the whole `selectedId`, so only the two rows whose selection changed re-render.
 *
 * **React concepts:** The three tools work *together*. `memo` alone fails if the props are unstable. `useCallback` and `useMemo` alone do nothing without a memoized consumer. `<Profiler>` measures commits programmatically; React DevTools → Profiler shows the same data visually.
 *
 * **Common mistakes:**
 * - Passing `selectedId` to every row: all 300 rows re-render on every selection.
 * - Concluding from a single measurement: development builds are slower and StrictMode doubles renders. Compare *relative* numbers, or use a production build.
 * - Optimizing before profiling.
 *
 * **Alternatives:** Virtualize long lists (react-window). Colocate the label state. The React Compiler.
 */
