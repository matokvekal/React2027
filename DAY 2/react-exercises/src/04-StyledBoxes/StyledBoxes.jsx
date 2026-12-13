/*
 * 04-StyledBoxes  ·  Style boxes with inline style and className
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
      {/* TODO 04-StyledBoxes: Box 1 — add an inline style object */}
      <div>Box 1 — inline style</div>
      {/* TODO 04-StyledBoxes: Box 2 — add the CSS class StyledBoxes__highlight */}
      <div>Box 2 — CSS class</div>
      <div className="StyledBoxes__track">
        {/* TODO 04-StyledBoxes: Box 3 — the width must come from `progress` */}
        <div className="StyledBoxes__bar">{progress}%</div>
      </div>
    </div>
  );
}

export default StyledBoxes;
