/*
 * 09-StyledButtons  ·  Style the buttons with styled-components   ✅ SOLUTION   🔴 DEPRECATED, don't teach (see TEACHER NOTES at the bottom)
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
//  Note: '$' is a styled-components convention, not a React or JavaScript rule.
import styled from 'styled-components';

function StyledButtons() {
  return (
    <Card>
      <Button>Normal</Button>
      <Button $primary>Primary</Button>
    </Card>
  );
}

const Button = styled.button`
  padding: 10px 22px;
  margin: 6px;
  border-radius: 10px;
  border: 2px solid #6366f1;
  font-weight: 700;
  cursor: pointer;
  color: ${(p) => (p.$primary ? 'white' : '#6366f1')};
  background: ${(p) => (p.$primary ? '#6366f1' : 'white')};
  transition: transform 0.15s;

  &:hover {
    transform: scale(1.08);
  }
`;

const Card = styled.div`
  padding: 20px;
  border-radius: 14px;
  background: #f1f5f9;
  text-align: center;
`;


export default StyledButtons;

/*
 * ===== TEACHER NOTES =====
 * 🔴 DEPRECATED: styled-components has been in maintenance mode since 2025 (bug fixes only, no new features),
 *    and runtime CSS-in-JS is no longer recommended for new React apps. Skip this exercise, or show it only as
 *    "you may meet this in old projects". Teach CSS Modules (05-CssModules) or plain CSS classes instead.
 *
 * **Solution:** `styled.button\`...\`` creates a real React component with its own scoped CSS. Props can change the CSS:
 * `${(p) => (p.$primary ? ... : ...)}`. The `$` prefix ("transient prop") keeps the prop away from the DOM.
 *
 * **Compare with:** 04-StyledBoxes (inline styles) and 05-CssModules (CSS Modules): three ways to style React components.
 *
 * **Common mistakes:** `primary` without `$` → React warns about an unknown DOM attribute; defining the styled component INSIDE
 * the render function (it is re-created on every render and loses state).
 */
