/*
 * 11-BlobButton  ·  Add a button that shows / hides the logo   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Let the component control the logo with its OWN state (compare with 09-Blob, where a prop from the parent controls it).
 * Concepts: useState, boolean toggle, conditional rendering, state vs props
 *
 * Task:
 *   1. Create a boolean state 'showLogo' that starts as 'true'.
 *   2. The button flips it on every click.
 *   3. Render the logo only when 'showLogo' is true (remove it from the DOM, not with CSS).
 *
 * Expected result:
 *   - Clicking the button hides the logo, clicking again shows it.
 */
import { useState } from 'react';
import logo from './logo.svg';
import './BlobButton.css';
function BlobButton() {
	const [showLogo, setShowLogo] = useState(true);

	return (
		<div className="BlobButton">
			Add a `showLogo` button into the `Blob` to show / hide the logo.
			<br />
			<button onClick={() => setShowLogo(!showLogo)}>{showLogo ? 'Hide logo' : 'Show logo'}</button>
			<br />
			{showLogo && <img src={logo} className="BlobButton__logo" alt="logo" />}
		</div>
	);
}

export default BlobButton;

/*
 * ===== TEACHER NOTES =====
 * **Solution:** a boolean state `showLogo` (starts `true`), a button that flips it, and `{showLogo && <img … />}`.
 *
 * **Compare with 09-Blob:** there the PARENT decides with a prop. Here the component decides by itself with its own state.
 * Props come from outside; state lives inside.
 *
 * **Common mistakes:** hiding with CSS instead of removing the element; `onClick={setShowLogo(!showLogo)}` (runs during render).
 */
