/*
 * 62-Users  ·  Fetch the users and list their names   ✅ SOLUTION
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
import { useEffect, useState } from 'react';
import './Users.css';
function Users() {
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetch('/api/users.json')
			.then((response) => {
				if (!response.ok) throw new Error(`HTTP ${response.status}`);
				return response.json();
			})
			.then((data) => {
				setUsers(data);
				setLoading(false);
			})
			.catch((error) => console.error('[62-Users] failed to load users', error));
	}, []);

	return (
		<div className="Users">
			<h3>Users:</h3>
			<p>
				Use the following API to make a list of user names:<br />
				<code>/api/users.json</code>
			</p>
			{loading && <p>Loading…</p>}
			<ul data-testid="users">
				{users.map((user) => (
					<li key={user.id}>{user.name}</li>
				))}
			</ul>
		</div>
	);
}

export default Users;

/*
 * ===== TEACHER NOTES =====
 * **Problem (original exercise #8):** An empty list. The original API URL (an S3 bucket) no longer exists, so the data now ships locally in `public/api/users.json`.
 *
 * **Solution:**
 * ```
 * const [users, setUsers] = useState([]);
 * const [loading, setLoading] = useState(true);
 * useEffect(() => {
 *   fetch('/api/users.json')
 *     .then((res) => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); })
 *     .then((data) => { setUsers(data); setLoading(false); })
 *     .catch((err) => console.error(err));
 * }, []);
 * ```
 *
 * **React concepts:** Fetching is a side effect, so it goes in `useEffect`. `[]` means "once on mount". Cleanup for fetches (ignore flag / AbortController) comes later, in 66-AbortFetch and 67-RaceCondition.
 *
 * **Common mistakes:**
 * - Fetching in the component body: an infinite loop of fetch → setState → render → fetch.
 * - `useEffect(async () => …)`: an effect must return a cleanup or nothing, not a Promise.
 * - Forgetting `response.ok`: `fetch` only rejects on *network* errors, not on 404 or 500.
 * - Rendering `users.map` before the data exists, when the initial state is `undefined`.
 *
 * **Alternatives:** An `async` function declared inside the effect. `AbortController` (66-AbortFetch). A custom `useFetch` hook (81-UseFetchDemo). TanStack Query in real apps.
 */
