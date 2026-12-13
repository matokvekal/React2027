/*
 * 10-Blob  ·  Show the logo only when showLogo is true   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Pass data from a parent to a child through props, and use a boolean prop to decide what to render.
 * Concepts: props, destructuring, conditional rendering with &&
 *
 * Task:
 *   1. The demo already renders '<Blob showLogo={true} />' and '<Blob showLogo={false} />'.
 *   2. Make 'Blob' accept a 'showLogo' prop (destructure it from the props object).
 *   3. Render the logo image only when 'showLogo' is true.
 *
 * Expected result:
 *   - The left Blob ("showLogo = true") shows the React logo.
 *   - The right Blob ("showLogo = false") shows only the text.
 */
import logo from './logo.svg';
import './Blob.css';

function Blob({ showLogo }) {
	return (
		<div className="Blob">
			Add a `showLogo` prop into the `Blob` component that determines whether or not to display the logo.<br />
			{showLogo && <img src={logo} className="Blob__logo" alt="logo" />}
		</div>
	);
}

// Demo: the parent passes the prop. You don't need to change this part.

function BlobExercise() {
	return (
		<div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
			<div style={{ flex: '1 1 220px' }} data-testid="blob-true">
				<code>showLogo = true</code>
				<Blob showLogo={true} />
			</div>
			<div style={{ flex: '1 1 220px' }} data-testid="blob-false">
				<code>showLogo = false</code>
				<Blob showLogo={false} />
			</div>
		</div>
	);
}

export default BlobExercise;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #1):** `Blob` always shows the logo and ignores the props its parent passes.
 *
 * **Solution:** `function Blob({ showLogo })` and `{showLogo && <img … />}`.
 *
 * **React concepts:** Props are the function's argument, a read-only object from the parent. `&&` renders the right side only when the left side is truthy. Props flow one way: from parent to child.
 *
 * **Common mistakes:**
 * - `function Blob(showLogo)`: the parameter is the whole props *object*, which is always truthy.
 * - Writing `showLogo="false"`: that is the *string* "false", which is truthy. Pass booleans with `{false}`.
 * - Trying to modify `props.showLogo` inside the child.
 *
 * **Alternatives:** A ternary `{showLogo ? <img/> : null}`, or an early `if (!showLogo) …` when whole blocks differ. A default value: `{ showLogo = true }`.
 */
