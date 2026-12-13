/*
 * 79-DebounceHookDemo  ·  Write a useDebounce hook   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Package the effect-based debounce from 71-DebounceEffect into a reusable 'useDebounce(value, delay)' hook.
 * Concepts: custom hook with an effect, debounce, generic reusable hooks
 *
 * Task:
 *   1. Implement 'useDebounce(value, delay = 500)' in 'useDebounce.js'. It returns the value only after it has stopped changing for 'delay' ms.
 *   2. Internally: a state for the debounced value, plus a 'useEffect' on '[value, delay]' with 'setTimeout' and a cleanup with 'clearTimeout'.
 *   3. The demo uses the hook twice, with different delays: one input with 300 ms and one slider with 1000 ms.
 *
 * Expected result:
 *   - Each "debounced" value updates only after you stop typing or sliding: about 0.3 s for the text, about 1 s for the slider.
 *   - The "updates" counters show far fewer debounced updates than raw changes.
 */
import { useEffect, useState } from 'react';
import { useDebounce } from './useDebounce.js';
import './DebounceHookDemo.css';

function useChangeCounter(value) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount((c) => c + 1);
  }, [value]);
  return count;
}

function DebounceHookDemo() {
  const [text, setText] = useState('');
  const [volume, setVolume] = useState(50);

  const debouncedText = useDebounce(text, 300);
  const debouncedVolume = useDebounce(volume, 1000);

  const rawTextChanges = useChangeCounter(text);
  const debouncedTextChanges = useChangeCounter(debouncedText);

  return (
    <div className="DebounceHookDemo">
      <div>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type fast…" data-testid="text" />
        <div>
          Debounced (300 ms): <code data-testid="debounced-text">{debouncedText || '—'}</code>
        </div>
        <small>
          updates: raw {rawTextChanges} · debounced <span data-testid="debounced-count">{debouncedTextChanges}</span>
        </small>
      </div>
      <div>
        <input type="range" min="0" max="100" value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
        <div>
          Volume {volume} → debounced (1000 ms): <strong data-testid="debounced-volume">{debouncedVolume}</strong>
        </div>
      </div>
    </div>
  );
}

export default DebounceHookDemo;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The stub returns the raw value, so nothing is debounced.
 *
 * **Solution:** See `useDebounce.js`: a debounced state, and an effect on `[value, delay]` whose cleanup cancels the pending timer.
 *
 * **React concepts:** Custom hooks can contain effects. The hook *owns* the timer lifecycle, so components stay declarative: `const debouncedQuery = useDebounce(query, 300)`.
 *
 * **Common mistakes:**
 * - Forgetting `delay` in the dependencies.
 * - Returning the timeout id, or a setter, instead of the value.
 * - Creating the debounced *function* with `lodash.debounce` inside the render: a new debounce on every render, so nothing is ever debounced.
 *
 * **Alternatives:** A `useDebouncedCallback(fn, delay)` variant that debounces a function using refs. `useDeferredValue` for render priority.
 */
