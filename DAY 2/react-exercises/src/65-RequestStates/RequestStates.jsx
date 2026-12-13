/*
 * 65-RequestStates  ·  Show Loading, Error, Empty and Success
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
  // TODO 65-RequestStates: add `status` ('idle' | 'loading' | 'success' | 'error') and `error` states

  const load = async () => {
    // TODO 65-RequestStates: set the status, handle errors with try/catch
    const data = await getProducts({ scenario });
    setProducts(data);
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
        <button type="button" onClick={load}>
          Load
        </button>
      </div>

      <div className="RequestStates__result" data-testid="result">
        {/* TODO 65-RequestStates: render idle / loading / error (+ Retry) / empty / success */}
        <ul>
          {products.map((product) => (
            <li key={product.id}>{product.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default RequestStates;
