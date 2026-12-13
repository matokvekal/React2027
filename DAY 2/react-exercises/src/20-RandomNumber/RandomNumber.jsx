/*
 * 20-RandomNumber  ·  Show a random number from 1 to 100
 * ------------------------------------------------------------------
 * What we learn: Store a generated value in state and display it. Practise writing a named event handler.
 * Concepts: useState, event handler, empty initial state
 *
 * Task:
 *   1. Create a state for the number. It starts empty ('null').
 *   2. Write a 'generate' handler that stores a random integer between 1 and 100 (inclusive).
 *   3. Show the number inside the blue '.box'.
 *
 * Expected result:
 *   - Before the first click the box is empty. Each click shows a new integer from 1 to 100.
 */
import './RandomNumber.css';

function RandomNumber() {
	// TODO 20-RandomNumber: state for the number + a handler that generates an integer 1–100

	return (
		<div className="RandomNumber">
			<p className="RandomNumber__explanation">
				When clicking on the button, make a random number (between 1-100) to appear in the box.
			</p>

			<button>Generate number!</button>
			<div className="box">

			</div>
		</div>
	);
}

export default RandomNumber;
