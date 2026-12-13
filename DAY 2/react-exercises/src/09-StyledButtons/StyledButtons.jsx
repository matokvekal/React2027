/*
 * 09-StyledButtons  ·  Style the buttons with styled-components
 * ------------------------------------------------------------------
 * What we learn: Style components with the styled-components library, and change the CSS according to a prop.
 * Concepts: styled-components, CSS-in-JS, styles from props
 *
 * Task:
 *   1. Import 'styled' from 'styled-components' (already installed).
 *   2. Create a 'Card' ('styled.div') and a 'Button' ('styled.button') with padding, border-radius and a hover effect.
 *   3. Add a '$primary' prop: a primary button is filled, a normal one is outlined.
 *
 * Expected result:
 *   - Two buttons in a gray card: "Normal" outlined, "Primary" filled. They grow a little on hover.
 */
// TODO 09-StyledButtons: import styled from 'styled-components'
//  Note: '$' is a styled-components convention, not a React or JavaScript rule.

function StyledButtons() {
  return (
    // TODO 09-StyledButtons: replace the div and the buttons with styled components: Card, Button and <Button $primary>
    <div>
      <button>Normal</button>
      <button>Primary</button>
    </div>
  );
}

export default StyledButtons;
