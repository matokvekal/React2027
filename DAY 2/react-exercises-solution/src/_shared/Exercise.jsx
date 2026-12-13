import { useState } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';
import './Exercise.css';

/**
 * One exercise box: the number (= folder name under src/), one short task line, and the live component.
 * Page infrastructure, not an exercise.
 */
export default function Exercise({ number, task, deprecated, children }) {
  const [resetKey, setResetKey] = useState(0);
  const [num, ...name] = number.split('-');

  return (
    <section className="exercise" id={number}>
      <header className="exercise__header">
        <div className="exercise__top">
          <span className="exercise__number">
            <b>{num}</b>
            {name.join('-')}
          </span>
          <button
            type="button"
            className="exercise__reset"
            title="Reset this exercise"
            onClick={() => setResetKey((k) => k + 1)}
          >
            ↺
          </button>
        </div>
        <h3 className="exercise__task">{task}</h3>
        {deprecated && <p className="exercise__deprecated">🔴 DEPRECATED (don't teach): {deprecated}</p>}
      </header>
      <div className="exercise__body">
        <ErrorBoundary key={resetKey} label={number}>
          {children}
        </ErrorBoundary>
      </div>
    </section>
  );
}
