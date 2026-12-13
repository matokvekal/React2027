/*
 * 05-CssModules  ·  Fix the CSS class collision with CSS Modules   ✅ SOLUTION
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

/*
 * ===== TEACHER NOTES =====
 * **Problem:** Two plain CSS files define `.cm-title`. Plain CSS is global, so the rule loaded last overrides the other, and both components get the same color.
 *
 * **Solution:** Rename to `*.module.css` (already provided), `import styles from './X.module.css'`, and use `className={styles.title}`. Vite generates unique class names per file.
 *
 * **React concepts:** CSS Modules give local scope for class names. They are supported by Vite with zero configuration. The imported `styles` object maps local names to generated names.
 *
 * **Common mistakes:**
 * - `import './Alert.module.css'` without using `styles`: the classes are hashed, so `className="title"` no longer matches anything.
 * - Using kebab-case names (`styles.cm-title` is a subtraction). Use camelCase names or `styles['cm-title']`.
 * - Expecting CSS Modules to scope element selectors such as `h4 {}`: only class selectors are renamed.
 *
 * **Alternatives:** BEM naming (`Alert__title`, used by the original exercises), or CSS-in-JS libraries (out of scope).
 */
