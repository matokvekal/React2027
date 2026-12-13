/*
 * Instrumentation for the comparison: a provided helper, you don't need to change it.
 * Counting renders in a module variable is impure on purpose: it measures, and it isn't app logic.
 */
const stats = {
  unoptimized: { commits: 0, ms: 0, rows: 0 },
  optimized: { commits: 0, ms: 0, rows: 0 },
};

export function countRowRender(panel) {
  stats[panel].rows += 1;
}

// <Profiler onRender> callback
export function onRender(id, phase, actualDuration) {
  stats[id].commits += 1;
  stats[id].ms += actualDuration;
  console.log(`[77-MemoComparison] ${id} ${phase}: ${actualDuration.toFixed(2)} ms`);
}

export function readStats() {
  return structuredClone(stats);
}

export function resetStats() {
  for (const key of Object.keys(stats)) stats[key] = { commits: 0, ms: 0, rows: 0 };
}
