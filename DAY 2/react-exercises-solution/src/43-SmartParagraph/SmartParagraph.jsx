/*
 * 43-SmartParagraph  ·  Toggle between the short and the full paragraph   ✅ SOLUTION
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
	const [isShort, setIsShort] = useState(false);

	return (
		<div className="SmartParagraph">
			<p className="SmartParagraph__explanation">
				When clicking on "Toggle" button,
				the following paragraph should display only 100 characters.
				The challenge is cutting between words!
				Clicking again should show all of the text back.
			</p>
			<p className="SmartParagraph__value" data-testid="paragraph">
				{isShort ? truncateAtWord(text, 100) : text}
			</p>
			<button onClick={() => setIsShort(!isShort)}>Toggle</button>
		</div>
	);
}

export function truncateAtWord(text, max) {
	const clean = text.replace(/\s+/g, ' '); // newlines and tabs → one space
	if (clean.length <= max) return clean;
	const lastSpace = clean.lastIndexOf(' ', max); // the last space before `max`
	return clean.slice(0, lastSpace) + '…';
}


export default SmartParagraph;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #15):** The button does nothing, and there is no truncation logic.
 *
 * **Solution:** `isShort` state plus a pure `truncateAtWord`: replace newlines and tabs with one space, and if the text is longer than `max`, cut at the last space before `max` (`lastIndexOf(' ', max)`), then append "…". The toggle is `setIsShort(!isShort)`.
 *
 * **React concepts:** Keep the original data and derive views from it. Pure helpers are easy to test and keep components small.
 *
 * **Common mistakes:**
 * - `text.substring(0, 100)` cuts in the middle of a word.
 * - Storing the short text in state (duplicated data).
 * - `split(' ')` and adding words until the length passes 100, which is off by one and adds the extra word.
 * - Ignoring the template-literal whitespace, so the count includes tabs.
 *
 * **Alternatives:** A regex: `text.slice(0, max + 1).replace(/\s+\S*$/, '')`. CSS `line-clamp` for a visual truncation (not character based).
 */
