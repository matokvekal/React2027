/*
 * 46-ColorPicker  ·  Tell the parent which color was picked   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Let a child tell its parent that something happened, by calling a function the parent passed down as a prop.
 * Concepts: callback props, controlled component, data down, events up
 *
 * Task:
 *   1. The parent ('ColorPickerExercise') owns 'selectedColor' and shows the preview box. The child 'ColorPicker' renders the swatches.
 *   2. Right now the child keeps its own state, so the parent never knows what was picked.
 *   3. Remove the child's state. The child receives 'selected' and 'onSelect' props, and calls 'onSelect(color)' on click.
 *   4. The parent passes 'selected={selectedColor}' and 'onSelect={setSelectedColor}'.
 *
 * Expected result:
 *   - Clicking a swatch changes the big preview box and its label in the parent.
 *   - The selected swatch has a thick border. There is only one source of truth.
 */
import { useState } from 'react';
import './ColorPicker.css';

const COLORS = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa'];

function ColorPicker({ colors, selected, onSelect }) {
  return (
    <div className="ColorPicker">
      {colors.map((color) => (
        <button
          key={color}
          type="button"
          aria-label={color}
          className={`ColorPicker__swatch ${color === selected ? 'ColorPicker__swatch--selected' : ''}`}
          style={{ backgroundColor: color }}
          onClick={() => onSelect(color)}
        />
      ))}
    </div>
  );
}



function ColorPickerExercise() {
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  return (
    <div className="ColorPicker__exercise">
      <ColorPicker colors={COLORS} selected={selectedColor} onSelect={setSelectedColor} />
      <div className="ColorPicker__preview" style={{ backgroundColor: selectedColor }} data-testid="preview">
        Parent sees: {selectedColor}
      </div>
    </div>
  );
}

export default ColorPickerExercise;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The child owns the selection in its private state. The parent's `selectedColor` never changes, so the preview is stuck.
 *
 * **Solution:** Make the child **controlled**: `function ColorPicker({ colors, selected, onSelect })` and `onClick={() => onSelect(color)}`. The parent passes `selected={selectedColor} onSelect={setSelectedColor}`.
 *
 * **React concepts:** Data flows down through props, and events flow up through callbacks. The component that owns the state decides; children report.
 *
 * **Common mistakes:**
 * - Keeping both a child state and a parent state, which then disagree.
 * - Calling the callback during render: `onSelect(color)` without an arrow function.
 * - Naming callbacks without the `on…` convention, which hurts readability.
 *
 * **Alternatives:** Pass a more specific handler (`onSelect={(c) => { setSelectedColor(c); log(c); }}`). Context for deeply nested trees (Day 3).
 */
