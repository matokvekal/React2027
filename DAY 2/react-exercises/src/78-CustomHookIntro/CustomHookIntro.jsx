/*
 * 78-CustomHookIntro  ·  Write useToggle and useCounter
 * ------------------------------------------------------------------
 * What we learn: Extract reusable stateful logic into functions whose names start with 'use', and reuse them in several components.
 * Concepts: custom hooks, reusing stateful logic, rules of hooks
 *
 * Task:
 *   1. The demo already uses 'useToggle' and 'useCounter', but both hooks are stubs that never change anything.
 *   2. Implement 'useToggle(initial = false)' in 'useToggle.js'. It returns '[value, toggle]'.
 *   3. Implement 'useCounter(initial = 0, step = 1)' in 'useCounter.js'. It returns '{ count, increment, decrement, reset }'.
 *   4. Notice: each component that calls a hook gets its own independent state.
 *
 * Expected result:
 *   - Each "Show details" button toggles only its own panel.
 *   - The two counters (step 1 and step 5) count independently. Reset returns each one to its initial value.
 */
import { useToggle } from './useToggle.js';
import { useCounter } from './useCounter.js';
import './CustomHookIntro.css';

function DetailsPanel({ title, children }) {
  const [open, toggle] = useToggle(false);
  return (
    <div className="CustomHookIntro__panel">
      <button type="button" onClick={toggle}>
        {open ? 'Hide' : 'Show'} details — {title}
      </button>
      {open && <p>{children}</p>}
    </div>
  );
}

function StepCounter({ step }) {
  const { count, increment, decrement, reset } = useCounter(0, step);
  return (
    <div className="CustomHookIntro__counter" data-testid={`counter-${step}`}>
      <button type="button" onClick={decrement}>
        −{step}
      </button>
      <strong>{count}</strong>
      <button type="button" onClick={increment}>
        +{step}
      </button>
      <button type="button" onClick={reset}>
        Reset
      </button>
    </div>
  );
}

function CustomHookIntro() {
  return (
    <div className="CustomHookIntro">
      <DetailsPanel title="Hooks">Hooks let you reuse stateful logic.</DetailsPanel>
      <DetailsPanel title="Rules">Only call hooks at the top level of components or other hooks.</DetailsPanel>
      <StepCounter step={1} />
      <StepCounter step={5} />
    </div>
  );
}

export default CustomHookIntro;
