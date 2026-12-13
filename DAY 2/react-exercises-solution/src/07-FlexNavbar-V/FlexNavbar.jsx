/*
 * 07-FlexNavbar  ·  Build a navbar with Flexbox   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Use Flexbox to lay out a navigation bar and to center content both horizontally and vertically.
 * Concepts: display: flex, justify-content, align-items, gap
 *
 * Task:
 *   1. All the work is in 'FlexNavbar.css', inside the rules marked TODO.
 *   2. Navbar: put the logo on the left and the links on the right ('display: flex' + 'justify-content: space-between'). Center them vertically with 'align-items'.
 *   3. Links: put them in one row with a 'gap' of 16px. Remove the list bullets and padding.
 *   4. Hero box: center the "Centered!" card both horizontally and vertically inside the 160px-high box.
 *
 * Expected result:
 *   - The navbar is one row: "⚛ Logo" on the left, then Home, Docs, Blog and Contact on the right.
 *   - The card stays exactly in the middle of the gray box, even when the window is resized.
 */
import './FlexNavbar.css';

function FlexNavbar() {
  return (
    <div className="FlexNavbar">
      <nav className="FlexNavbar__bar">
        <span className="FlexNavbar__logo">⚛ Logo</span>
        <ul className="FlexNavbar__links">
          <li>Home</li>
          <li>Docs</li>
          <li>Blog</li>
          <li>Contact</li>
        </ul>
      </nav>
      <div className="FlexNavbar__hero">
        <div className="FlexNavbar__card">Centered!</div>
      </div>
    </div>
  );
}

export default FlexNavbar;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The navbar items stack vertically, and the box sits in the top-left corner of the hero box.
 *
 * **Solution:** See the SOL blocks in `FlexNavbar.css`. Use `display:flex; justify-content:space-between; align-items:center` for the bar, `display:flex; gap:16px` for the links, and `display:flex; justify-content:center; align-items:center` for the hero.
 *
 * **React concepts:** None specific: layout is plain CSS. The component only provides structure and class names.
 *
 * **Common mistakes:**
 * - Putting `display:flex` on the *children* instead of the container.
 * - Mixing up the axes: `justify-content` works on the main axis (row = horizontal), and `align-items` on the cross axis.
 * - Centering with margins or `position:absolute` hacks.
 *
 * **Alternatives:** CSS Grid: `display:grid; place-items:center` centers in one line. Or `margin-left:auto` on the links to push them right.
 */
