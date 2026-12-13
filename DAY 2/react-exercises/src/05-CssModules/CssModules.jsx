/*
 * 05-CssModules  ·  Fix the CSS class collision with CSS Modules
 * ------------------------------------------------------------------
 * What we learn: See why plain CSS class names are global, and fix the collision with CSS Modules ('*.module.css').
 * Concepts: CSS Modules, global CSS scope
 *
 * Task:
 *   1. 'Alert' and 'Badge' both use a class named 'cm-title', from two different plain CSS files. Look at the demo: both titles get the same color, because the last CSS file loaded wins.
 *   2. In 'Alert.jsx', import the CSS Module instead: 'import styles from "./Alert.module.css"'. Use 'className={styles.title}' and 'styles.box'.
 *   3. Do the same in 'Badge.jsx' with 'Badge.module.css'.
 *   4. Inspect the elements in DevTools and compare the generated class names (for example '_title_x1y2z').
 *
 * Expected result:
 *   - The Alert title is red and the Badge title is purple: each component keeps its own style.
 *   - The generated class names in DevTools are unique per file.
 */
import Alert from './Alert.jsx';
import Badge from './Badge.jsx';

function CssModules() {
  return (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <Alert title="Payment failed" message="Your card was declined." />
      <Badge title="PRO plan" />
    </div>
  );
}

export default CssModules;
