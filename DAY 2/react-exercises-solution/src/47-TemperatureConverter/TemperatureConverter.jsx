/*
 * 47-TemperatureConverter  ·  Keep °C and °F in sync   ✅ SOLUTION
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
function TemperatureInput({ scale, temperature, onTemperatureChange }) {
  return (
    <label className="TemperatureConverter__field">
      Temperature in {SCALE_NAMES[scale]}:
      <input
        value={temperature}
        onChange={(event) => onTemperatureChange(event.target.value)}
        data-testid={`input-${scale}`}
      />
    </label>
  );
}
function TemperatureConverter() {
  const [state, setState] = useState({ value: '', scale: 'c' });

  const celsius = state.scale === 'f' ? tryConvert(state.value, toCelsius) : state.value;
  const fahrenheit = state.scale === 'c' ? tryConvert(state.value, toFahrenheit) : state.value;
  const boils = Number(celsius) >= 100;

  return (
    <div className="TemperatureConverter">
      <TemperatureInput scale="c" temperature={celsius} onTemperatureChange={(value) => setState({ value, scale: 'c' })} />
      <TemperatureInput
        scale="f"
        temperature={fahrenheit}
        onTemperatureChange={(value) => setState({ value, scale: 'f' })}
      />
      <p className="TemperatureConverter__verdict" data-testid="verdict">
        {boils ? '💧 The water would boil.' : 'The water would not boil.'}
      </p>
    </div>
  );
}

export default TemperatureConverter;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** Two sibling inputs each keep private state. Siblings cannot read each other's state, so they never agree.
 *
 * **Solution:** Move the state to the parent (`{ value, scale }`). Pass the converted value and a change callback to each input. Derive the other scale and the verdict during render.
 *
 * **React concepts:** Lifting state up. The single source of truth lives in the closest common ancestor. Children become controlled, stateless and reusable. Storing *what the user typed* (plus its scale) avoids rounding loops.
 *
 * **Common mistakes:**
 * - Storing both celsius and fahrenheit in state and syncing them (redundant state, see 42-CartTotal).
 * - Syncing the siblings with `useEffect`.
 * - Converting the empty string to `0`. Keep `''` to allow an empty input.
 *
 * **Alternatives:** Store only celsius, but then editing °F rounds through °C. Context for far-apart components (Day 3).
 */
