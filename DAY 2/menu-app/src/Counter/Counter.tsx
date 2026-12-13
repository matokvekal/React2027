/*
 * Counter — useState with TypeScript.
 * What we learn:
 *   - useState(start) infers the type `number` from the start value. You can also write it: useState<number>(start)
 *   - setCount(count + 1) ✔   count++ ✘ (count is a const, and changing it directly never re-renders)
 *   - The updater form setCount(c => c + 1) is the safe way when the new value depends on the old one
 */
import { useState } from 'react';
import './Counter.css';

type CounterProps = {
  start?: number;
};

function Counter({ start = 0 }: CounterProps) {
  const [count, setCount] = useState<number>(start);

  return (
    <div className="Counter">
      <button onClick={() => setCount((c) => c - 1)}>−</button>
      <span className="Counter__value">{count}</span>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
      <button className="Counter__reset" onClick={() => setCount(start)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;
