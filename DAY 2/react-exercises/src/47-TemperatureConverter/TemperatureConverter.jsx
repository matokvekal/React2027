/*
 * 47-TemperatureConverter  ·  Keep °C and °F in sync
 * ------------------------------------------------------------------
 * What we learn: When two siblings must show the same data, move ("lift") the state to their closest common parent and pass it down.
 * Concepts: lifting state up, single source of truth, derived values, controlled inputs
 *
 * Task:
 *   1. Each 'TemperatureInput' has its own state, so the two inputs never agree, and the verdict below never changes.
 *   2. Lift the state up: 'TemperatureConverter' holds one state, '{ value, scale }' (the last edited value and its scale).
 *   3. Each 'TemperatureInput' becomes controlled: it receives 'temperature' and 'onTemperatureChange' props and has no state.
 *   4. Compute the Celsius and Fahrenheit values during render with the provided 'toCelsius' and 'toFahrenheit' helpers.
 *   5. Show "💧 The water would boil." when the Celsius value is 100 or more, otherwise "The water would not boil."
 *
 * Expected result:
 *   - Typing 100 in Celsius shows 212 in Fahrenheit, and "would boil".
 *   - Typing 32 in Fahrenheit shows 0 in Celsius.
 *   - Clearing a field clears the other one too.
 */
import { useState } from 'react';
import './TemperatureConverter.css';

const SCALE_NAMES = { c: 'Celsius', f: 'Fahrenheit' };

export const toCelsius = (f) => ((f - 32) * 5) / 9;
export const toFahrenheit = (c) => (c * 9) / 5 + 32;

/** Converts a string temperature with `convert`; returns '' for empty or invalid input. */
export function tryConvert(temperature, convert) {
  const input = parseFloat(temperature);
  if (Number.isNaN(input)) return '';
  return String(Math.round(convert(input) * 1000) / 1000);
}

// TODO 47-TemperatureConverter: make this component controlled — props `temperature` and `onTemperatureChange`, no local state
function TemperatureInput({ scale }) {
  const [temperature, setTemperature] = useState('');
  return (
    <label className="TemperatureConverter__field">
      Temperature in {SCALE_NAMES[scale]}:
      <input value={temperature} onChange={(event) => setTemperature(event.target.value)} data-testid={`input-${scale}`} />
    </label>
  );
}

function TemperatureConverter() {
  // TODO 47-TemperatureConverter: lift the state up here: { value, scale }, compute celsius & fahrenheit, render the verdict
  return (
    <div className="TemperatureConverter">
      <TemperatureInput scale="c" />
      <TemperatureInput scale="f" />
      <p className="TemperatureConverter__verdict">The water would not boil.</p>
    </div>
  );
}

export default TemperatureConverter;
