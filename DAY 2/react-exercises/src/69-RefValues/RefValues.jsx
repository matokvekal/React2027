/*
 * 69-RefValues  ·  Keep a value between renders with useRef
 * ------------------------------------------------------------------
 * What we learn: Use a ref to keep a value between renders without causing a render (such as a timer id), and see how a ref differs from state and from a plain variable.
 * Concepts: useRef as an instance variable, refs do not trigger renders, storing timer ids
 *
 * Task:
 *   1. Part 1 (bug): the stopwatch stores the interval id in a plain 'let intervalId'. "Stop" doesn't stop it, because each render creates a new 'intervalId' variable, so the id is lost. Store the id in a ref instead.
 *   2. Make "Start" do nothing while the stopwatch is already running (check the ref).
 *   3. Part 2 (observe): "+1 ref" increments 'clicksRef.current', and "+1 state" increments a state. Which one updates the screen immediately? When does the ref value appear?
 *   4. Implement the "+1 ref" handler.
 *
 * Expected result:
 *   - Start counts tenths of a second, Stop stops it, and Start continues. Double-clicking Start does not double the speed.
 *   - Clicking "+1 ref" does not change the screen until something else re-renders (for example "+1 state").
 */
import { useRef, useState } from 'react';
import './RefValues.css';

function Stopwatch() {
  const [tenths, setTenths] = useState(0);
  // TODO 69-RefValues (part 1): this variable is recreated on every render → keep the id in a ref
  let intervalId = null;

  const start = () => {
    intervalId = setInterval(() => setTenths((t) => t + 1), 100);
  };

  const stop = () => {
    clearInterval(intervalId);
  };

  return (
    <div className="RefValues__box">
      <div className="RefValues__time" data-testid="stopwatch">
        {(tenths / 10).toFixed(1)} s
      </div>
      <button type="button" onClick={start}>
        Start
      </button>
      <button type="button" onClick={stop}>
        Stop
      </button>
      <button type="button" onClick={() => setTenths(0)}>
        Reset
      </button>
    </div>
  );
}

function RefVsState() {
  const clicksRef = useRef(0);
  const [stateClicks, setStateClicks] = useState(0);

  const addRefClick = () => {
    // TODO 69-RefValues (part 2): increment clicksRef.current and log it
  };

  return (
    <div className="RefValues__box">
      {/* Reading a ref during render is normally avoided. Here it's on purpose, to SHOW that it doesn't re-render. */}
      {/* eslint-disable-next-line react-hooks/refs */}
      <div data-testid="ref-clicks">Ref clicks (on screen): {clicksRef.current}</div>
      <div data-testid="state-clicks">State clicks: {stateClicks}</div>
      <button type="button" onClick={addRefClick}>
        +1 ref
      </button>
      <button type="button" onClick={() => setStateClicks((n) => n + 1)}>
        +1 state
      </button>
    </div>
  );
}

function RefValues() {
  return (
    <div className="RefValues">
      <Stopwatch />
      <RefVsState />
    </div>
  );
}

export default RefValues;
