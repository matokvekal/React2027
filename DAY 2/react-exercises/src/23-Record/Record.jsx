/*
 * 23-Record  ·  Show the time of the last click
 * ------------------------------------------------------------------
 * What we learn: Save a value that is created inside an event handler (the click time) in state, and display it.
 * Concepts: useState, onClick, Date
 *
 * Task:
 *   1. Create a state that starts as 'null'.
 *   2. On every click, store 'new Date().toLocaleString()' in it.
 *   3. Show the value inside the blue box.
 *
 * Expected result:
 *   - Every click on "Click Here" updates the blue box with the current date and time.
 */
import './Record.css';

function Record() {
	// TODO 23-Record: create a state that holds the date and time of the last click

	return (
		<div className="Record">
			<p>Clicking on the button should display the date and time of the last click in the blue box.</p>
			<div className="wrapper">
				{/* TODO 23-Record: save the current date and time on click */}
				<button className="recorder">Click Here</button>
			</div>
			<div className="blue-box">
				{/* Date and time should be displayed here */}
			</div>
		</div>
	);
}

export default Record;
