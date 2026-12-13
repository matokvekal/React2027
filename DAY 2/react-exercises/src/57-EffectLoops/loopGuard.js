/*
 * Safety net for the workshop: a provided helper, you don't need to change it.
 * If an effect runs more than `limit` times within one second, the effect throws.
 * The card's error boundary then shows the error, instead of the tab freezing.
 */
const runs = {};

export function loopGuard(name, limit = 40) {
  const now = Date.now();
  const entry = runs[name] && now - runs[name].start < 1000 ? runs[name] : { start: now, count: 0 };
  entry.count += 1;
  runs[name] = entry;
  if (entry.count > limit) {
    runs[name] = undefined;
    throw new Error(`Infinite effect loop detected in "${name}" (stopped by the safety guard).`);
  }
}
