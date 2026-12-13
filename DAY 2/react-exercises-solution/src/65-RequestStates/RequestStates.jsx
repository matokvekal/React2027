/*
 * 65-RequestStates  ·  Show Loading, Error, Empty and Success   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Model the four UI states of a request explicitly, so the user always sees what is happening.
 * Concepts: request status, error handling, empty state, try/catch/finally
 *
 * Task:
 *   1. Pick a scenario (success, empty, error or slow) and click "Load". It calls the provided 'getProducts({ scenario })' from 'src/api/fakeApi.js'.
 *   2. Right now only the success path is handled. During loading nothing shows; errors crash silently in the console; an empty response shows a blank list.
 *   3. Add a 'status' state: '"idle" | "loading" | "success" | "error"', plus an 'error' state. Set them correctly in 'load' with try / catch.
 *   4. Render: idle → "Choose a scenario and click Load". loading → a spinner text. error → the message plus a "Retry" button. success with 0 items → "No products found". success → the list.
 *   5. Disable the "Load" button while loading.
 *
 * Expected result:
 *   - "error" shows "HTTP 500 — Internal Server Error" and a working Retry button.
 *   - "empty" shows "No products found". "slow" shows "Loading…" for 3 seconds, then the products.
 */
import { useState } from 'react';
import { getProducts } from '../_shared/fakeApi.js';
import './RequestStates.css';

const SCENARIOS = ['success', 'empty', 'error', 'slow'];

function RequestStates() {
  const [scenario, setScenario] = useState('success');
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  const load = async () => {
    setStatus('loading');
    setError(null);
    try {
      const data = await getProducts({ scenario });
      setProducts(data);
      setStatus('success');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  return (
    <div className="RequestStates">
      <div className="RequestStates__controls">
        {SCENARIOS.map((name) => (
          <label key={name}>
            <input
              type="radio"
              name="ex051-scenario"
              value={name}
              checked={scenario === name}
              onChange={() => setScenario(name)}
            />{' '}
            {name}
          </label>
        ))}
        <button type="button" onClick={load} disabled={status === 'loading'}>
          Load
        </button>
      </div>

      <div className="RequestStates__result" data-testid="result">
        {status === 'idle' && <p className="RequestStates__muted">Choose a scenario and click Load.</p>}
        {status === 'loading' && <p className="RequestStates__muted">⏳ Loading…</p>}
        {status === 'error' && (
          <div className="RequestStates__error" role="alert">
            {error}{' '}
            <button type="button" onClick={load}>
              Retry
            </button>
          </div>
        )}
        {status === 'success' && products.length === 0 && <p className="RequestStates__muted">No products found.</p>}
        {status === 'success' && products.length > 0 && (
          <ul>
            {products.map((product) => (
              <li key={product.id}>{product.name}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default RequestStates;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** Only the happy path is handled. Loading, errors and empty results are invisible, and there is a nasty unhandled promise rejection.
 *
 * **Solution:** A `status` state machine plus an `error` state. `load` sets 'loading', then 'success' or 'error' in try/catch. The render branches on the status, then on `products.length === 0`.
 *
 * **React concepts:** UI = f(state). Model impossible states away: one `status` instead of separate `isLoading` and `isError` booleans that can contradict each other. Empty is a successful result, not an error.
 *
 * **Common mistakes:**
 * - `isLoading` and `error` booleans that disagree (loading *and* error at the same time).
 * - Forgetting to reset `error` on retry.
 * - Treating `[]` as falsy (it is truthy!), or showing "No products" while still loading.
 * - Not disabling the button, which allows duplicate requests.
 *
 * **Alternatives:** `useReducer` for the request state machine. A `useFetch` hook (81-UseFetchDemo). Suspense with a data library.
 */
