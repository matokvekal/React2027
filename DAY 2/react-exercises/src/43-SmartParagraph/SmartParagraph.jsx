/*
 * 43-SmartParagraph  ·  Toggle between the short and the full paragraph
 * ------------------------------------------------------------------
 * What we learn: Toggle between two derived views of the same data, and keep the string logic in a pure helper function.
 * Concepts: toggle state, derived display value, pure helper functions, string manipulation
 *
 * Task:
 *   1. Add a boolean state 'isShort'. The "Toggle" button flips it.
 *   2. Write a pure helper 'truncateAtWord(text, max)' outside the component. It cuts the text to at most 'max' (100) characters without cutting a word in half, then adds "…".
 *   3. The text contains newlines and tabs from the template literal. Normalise whitespace first ('replace(/\s+/g, " ")').
 *   4. Render either the full text or the truncated text. Don't store the truncated text in state.
 *
 * Expected result:
 *   - First click: the paragraph ends with "…" after a whole word, and is at most 100 characters before the "…".
 *   - Second click: the full text is back.
 */
import {useState} from 'react';
import './SmartParagraph.css';

function SmartParagraph() {

	const [text] = useState(
		`I must explain to you how all this mistaken idea of
		denouncing pleasure and praising pain was born and I will give
		you a complete account of the system and expound the actual
		teachings of great explorers.`
	);
	// TODO 43-SmartParagraph: a toggle state, and a pure helper truncateAtWord(text, 100) defined OUTSIDE the component

	return (
		<div className="SmartParagraph">
			<p className="SmartParagraph__explanation">
				When clicking on "Toggle" button,
				the following paragraph should display only 100 characters.
				The challenge is cutting between words!
				Clicking again should show all of the text back.
			</p>
			<p className="SmartParagraph__value">
				{text}
			</p>
			<button>Toggle</button>
		</div>
	);
}

export default SmartParagraph;
