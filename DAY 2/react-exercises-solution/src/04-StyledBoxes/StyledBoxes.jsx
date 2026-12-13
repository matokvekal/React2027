/*
 * 04-StyledBoxes  ·  Style boxes with inline style and className   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Style elements with a CSS class ('className') and with the inline 'style' object, and know when to use each.
 * Concepts: style object, className, dynamic styles
 *
 * Task:
 *   1. Box 1: give it an inline 'style' object with 'backgroundColor: "#ffe9a8"', 'padding: 12' and 'borderRadius: 8'. Property names are camelCase, and a number means px.
 *   2. Box 2: give it the existing CSS class 'StyledBoxes__highlight' from 'StyledBoxes.css'.
 *   3. Box 3 (progress bar): the inner bar's width must come from the 'progress' variable (65 → '"65%"'). Use an inline style with a template literal.
 *
 * Expected result:
 *   - Box 1 is yellow with rounded corners.
 *   - Box 2 has a blue border and bold text from the CSS file.
 *   - The progress bar is filled to 65%. Changing 'progress' in the code changes the width.
 */
import './StyledBoxes.css';

const progress = 65;

function StyledBoxes() {
  return (
    <div className="StyledBoxes">
      <div style={{ backgroundColor: '#ffe9a8', padding: 12, borderRadius: 8 }}>Box 1 — inline style</div>
      <div className="StyledBoxes__highlight">Box 2 — CSS class</div>
      <div className="StyledBoxes__track">
        <div className="StyledBoxes__bar" style={{ width: `${progress}%` }}>
          {progress}%
        </div>
      </div>
    </div>
  );
}

export default StyledBoxes;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** Three unstyled boxes.
 *
 * **Solution:** `style={{ backgroundColor: '#ffe9a8', padding: 12, borderRadius: 8 }}`, `className="StyledBoxes__highlight"`, and `style={{ width: `${progress}%` }}`.
 *
 * **React concepts:** `style` takes an object, not a string. Keys are camelCase DOM style properties, and unitless numbers become px. `className` maps to the CSS class attribute. Use inline styles for truly dynamic values, and classes for everything else.
 *
 * **Common mistakes:**
 * - `style="color: red"`: React throws, because the `style` prop expects a mapping.
 * - `background-color` as a key (it must be `backgroundColor`).
 * - `width: progress` without `%`: React adds px, so the bar is 65px wide.
 *
 * **Alternatives:** A CSS custom property: `style={{ '--progress': `${progress}%` }}` with `width: var(--progress)` in the CSS file.
 */
