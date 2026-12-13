/*
 * 62-Users  ·  Fetch the users and list their names
 * ------------------------------------------------------------------
 * What we learn: Load data from a REST endpoint when the component mounts, store it in state and render it.
 * Concepts: fetch, useEffect on mount, storing response data in state, response.ok
 *
 * Task:
 *   1. In a 'useEffect' with an empty dependency array, call 'fetch("/api/users.json")'.
 *   2. Check 'response.ok', then parse the JSON and store the array in a 'users' state (initially '[]').
 *   3. Render one '<li>' per user, showing 'user.name', with 'user.id' as the key.
 *   4. Bonus: show "Loading…" until the data arrives.
 *
 * Expected result:
 *   - After a moment, a list of 10 names appears, starting with "Leanne Graham".
 *   - Network tab: the request to '/api/users.json' returns 200. (In development, StrictMode may send it twice.)
 */
import './Users.css';

function Users() {
	// TODO 62-Users: state for the users, and an effect that fetches /api/users.json once on mount

	return (
		<div className="Users">
			<h3>Users:</h3>
			<p>
				Use the following API to make a list of user names:<br />
				<code>/api/users.json</code>
			</p>
			<ul>

			</ul>
		</div>
	);
}

export default Users;
