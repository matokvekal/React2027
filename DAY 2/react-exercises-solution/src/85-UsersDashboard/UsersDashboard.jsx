/*
 * 85-UsersDashboard  ·  Build a users dashboard   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Build a two-pane dashboard: a searchable user list on the left and the selected user's details on the right. The details are loaded per selection without race conditions.
 * Concepts: master/detail, lifting state up, fetch with abort, request states, derived search, composition
 *
 * Task:
 *   1. On mount, load the user list with 'getUsers({ signal })' (from 'src/api/fakeApi.js'). Show loading and error states.
 *   2. A search input filters the list by name or city, case-insensitive. The filtered list is derived during render.
 *   3. 'selectedId' lives in 'UsersDashboard'. 'UserList' receives 'users', 'selectedId' and 'onSelect'. 'UserDetails' receives 'userId'.
 *   4. 'UserDetails' fetches 'getUser(userId, { signal })' whenever 'userId' changes, aborting the previous request. It shows loading, error and the details card. With no selection it shows "Select a user".
 *   5. Highlight the selected user in the list. Clicking users quickly must never show the wrong details.
 *
 * Expected result:
 *   - The list loads 10 users. Typing "haifa" shows only Ervin Howell.
 *   - Selecting a user shows a loading state, then their role, email, phone, company and bio.
 *   - Clicking users rapidly always ends on the details of the last clicked user.
 */
import { useState } from 'react';
import { useEffect } from 'react';
import { getUser, getUsers } from '../_shared/fakeApi.js';
import './UsersDashboard.css';

function UsersDashboard() {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState('loading');
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    getUsers({ signal: controller.signal })
      .then((data) => {
        setUsers(data);
        setStatus('success');
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error');
      });
    return () => controller.abort();
  }, []);

  const q = query.trim().toLowerCase();
  const visibleUsers = users.filter((u) => u.name.toLowerCase().includes(q) || u.city.toLowerCase().includes(q));

  return (
    <div className="UsersDashboard">
      <div className="UsersDashboard__list">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search name or city…"
          data-testid="dashboard-search"
        />
        {status === 'loading' && <p className="UsersDashboard__muted">Loading users…</p>}
        {status === 'error' && <p className="UsersDashboard__error">Could not load users.</p>}
        {status === 'success' && <UserList users={visibleUsers} selectedId={selectedId} onSelect={setSelectedId} />}
      </div>
      <div className="UsersDashboard__details">
        <UserDetails userId={selectedId} />
      </div>
    </div>
  );
}

function UserList({ users, selectedId, onSelect }) {
  if (users.length === 0) return <p className="UsersDashboard__muted">No users match.</p>;
  return (
    <ul data-testid="dashboard-list">
      {users.map((user) => (
        <li key={user.id}>
          <button
            type="button"
            className={user.id === selectedId ? 'UsersDashboard__selected' : ''}
            onClick={() => onSelect(user.id)}
          >
            <strong>{user.name}</strong>
            <small>{user.city}</small>
          </button>
        </li>
      ))}
    </ul>
  );
}

function UserDetails({ userId }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId === null) return;
    const controller = new AbortController();
    setStatus('loading');
    getUser(userId, { signal: controller.signal })
      .then((data) => {
        setUser(data);
        setStatus('success');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setStatus('error');
      });
    return () => controller.abort();
  }, [userId]);

  if (userId === null) return <p className="UsersDashboard__muted">Select a user</p>;
  if (status === 'loading' || status === 'idle') return <p className="UsersDashboard__muted">Loading user #{userId}…</p>;
  if (status === 'error') return <p className="UsersDashboard__error">Error: {error}</p>;
  return (
    <div className="UsersDashboard__card" data-testid="dashboard-details">
      <h4>{user.name}</h4>
      <div className="UsersDashboard__role">{user.role}</div>
      <dl>
        <dt>Email</dt>
        <dd>{user.email}</dd>
        <dt>Phone</dt>
        <dd>{user.phone}</dd>
        <dt>Company</dt>
        <dd>{user.company}</dd>
        <dt>City</dt>
        <dd>{user.city}</dd>
      </dl>
      <p>{user.bio}</p>
    </div>
  );
}


export default UsersDashboard;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** A skeleton. This exercise combines sections 6, 8 and 9.
 *
 * **Solution highlights:**
 * - A list fetch on mount with an AbortController, and a `status` for the list
 * - `visibleUsers` derived from `query` (name or city, case-insensitive)
 * - `selectedId` lifted into the dashboard. `UserList` is controlled through `selectedId` and `onSelect`.
 * - `UserDetails` has its own effect on `[userId]`, which aborts the previous request, so races are impossible
 *
 * **React concepts:** Master/detail state design: the parent owns the selection, and each pane owns its own fetching. Effects per component keep the concerns separate.
 *
 * **Common mistakes:**
 * - Storing the whole selected user object from the list, then fetching details into the same state (two sources of truth).
 * - Fetching the details in the parent's click handler without cancellation, which causes races.
 * - Filtering by name only, or case-sensitively.
 * - Forgetting the "no selection" state.
 *
 * **Alternatives:** Put `key={userId}` on `UserDetails` to reset its state per user. Cache the details per id in a `Map` stored in a ref. TanStack Query.
 */
