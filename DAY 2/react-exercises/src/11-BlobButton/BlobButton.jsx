/*
 * 11-BlobButton  ·  Add a button that shows / hides the logo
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
import logo from './logo.svg';
import './BlobButton.css';

function BlobButton() {
	// TODO 11-BlobButton: create a boolean state: is the logo visible?

	return (
		<div className="BlobButton">
			Add a `showLogo` button into the `Blob` to show / hide the logo.
			<br />
			{/* TODO 11-BlobButton: the button flips the state, and the logo is rendered only when it is true */}
			<button>Show / Hide logo</button>
			<br />
			<img src={logo} className="BlobButton__logo" alt="logo" />
		</div>
	);
}

export default BlobButton;
