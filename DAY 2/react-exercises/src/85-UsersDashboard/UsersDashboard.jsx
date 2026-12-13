/*
 * 85-UsersDashboard  ·  Build a users dashboard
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
import './UsersDashboard.css';

// TODO 85-UsersDashboard: build UserList({ users, selectedId, onSelect }) and UserDetails({ userId }) (fetch with abort),
//              load the users on mount, derive the filtered list from the search query, and lift selectedId here.
function UsersDashboard() {
  const [query, setQuery] = useState('');
  return (
    <div className="UsersDashboard">
      <div className="UsersDashboard__list">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name or city…" />
        <p className="UsersDashboard__muted">The user list will appear here.</p>
      </div>
      <div className="UsersDashboard__details">
        <p className="UsersDashboard__muted">Select a user</p>
      </div>
    </div>
  );
}

export default UsersDashboard;
