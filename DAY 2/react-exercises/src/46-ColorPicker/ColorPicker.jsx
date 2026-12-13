/*
 * 46-ColorPicker  ·  Tell the parent which color was picked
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

// TODO 46-ColorPicker: remove the local state; receive `selected` and `onSelect` props and call onSelect(color)
function ColorPicker({ colors }) {
  const [selected, setSelected] = useState(colors[0]);
  return (
    <div className="ColorPicker">
      {colors.map((color) => (
        <button
          key={color}
          type="button"
          aria-label={color}
          className={`ColorPicker__swatch ${color === selected ? 'ColorPicker__swatch--selected' : ''}`}
          style={{ backgroundColor: color }}
          onClick={() => setSelected(color)}
        />
      ))}
    </div>
  );
}

function ColorPickerExercise() {
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  return (
    <div className="ColorPicker__exercise">
      {/* TODO 46-ColorPicker: pass the current color and a callback down */}
      <ColorPicker colors={COLORS} />
      <div className="ColorPicker__preview" style={{ backgroundColor: selectedColor }} data-testid="preview">
        Parent sees: {selectedColor}
      </div>
    </div>
  );
}

export default ColorPickerExercise;
