/*
 * 75-UseMemoExpensive  ·  Stop the slow calculation on every keystroke
 * ------------------------------------------------------------------
 * What we learn: Cache an expensive calculation with 'useMemo', so it only re-runs when its inputs change.
 * Concepts: useMemo, caching expensive computations, console.time
 *
 * Task:
 *   1. The component counts the prime numbers up to 'limit' with a slow algorithm. Every render logs '[75-UseMemoExpensive] primes: XX ms' ('console.time').
 *   2. Click "Toggle theme" or type in the name field. Each of those renders recalculates the primes, although 'limit' didn't change, and the UI stutters.
 *   3. Wrap the calculation in 'useMemo(() => …, [limit])'.
 *   4. Check that changing the limit still recalculates.
 *
 * Expected result:
 *   - Typing and theme toggles are instant and log no prime calculation.
 *   - Changing the limit logs exactly one new calculation (two in StrictMode development).
 */
import { useState } from 'react';
import './UseMemoExpensive.css';

function countPrimes(limit) {
  console.time('[75-UseMemoExpensive] primes');
  let count = 0;
  for (let n = 2; n <= limit; n++) {
    let isPrime = true;
    for (let d = 2; d * d <= n; d++) {
      if (n % d === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) count++;
  }
  console.timeEnd('[75-UseMemoExpensive] primes');
  return count;
}

function UseMemoExpensive() {
  const [limit, setLimit] = useState(300000);
  const [dark, setDark] = useState(false);
  const [name, setName] = useState('');

  // TODO 75-UseMemoExpensive: this runs on EVERY render → cache it so it only re-runs when `limit` changes
  const primeCount = countPrimes(limit);

  return (
    <div className={`UseMemoExpensive ${dark ? 'UseMemoExpensive--dark' : ''}`}>
      <label>
        Limit:{' '}
        <select value={limit} onChange={(event) => setLimit(Number(event.target.value))} data-testid="limit">
          <option value={100000}>100,000</option>
          <option value={300000}>300,000</option>
          <option value={600000}>600,000</option>
        </select>
      </label>
      <p data-testid="prime-count">
        There are <strong>{primeCount.toLocaleString()}</strong> primes up to {limit.toLocaleString()}.
      </p>
      <label>
        Your name: <input value={name} onChange={(event) => setName(event.target.value)} data-testid="name" />
      </label>
      <button type="button" onClick={() => setDark((d) => !d)} data-testid="theme">
        Toggle theme
      </button>
    </div>
  );
}

export default UseMemoExpensive;
