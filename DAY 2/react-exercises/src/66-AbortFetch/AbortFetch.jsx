/*
 * 66-AbortFetch  ·  Cancel the request with AbortController
 * ------------------------------------------------------------------
 * What we learn: Cancel an in-flight request when the component unmounts or when its input changes, and ignore the resulting 'AbortError'.
 * Concepts: AbortController, AbortSignal, cancelling requests in cleanup, AbortError
 *
 * Task:
 *   1. Open the console. 'fakeApi' logs every request: '[fakeApi] GET /users/3 … → 200 / aborted'. Each request takes 1.5 seconds.
 *   2. Open the panel and immediately click "Close panel", or quickly switch users. Every request still completes ('→ 200'), and the response is processed by a component that is already gone or out of date.
 *   3. In the effect, create an 'AbortController', pass '{ signal: controller.signal }' to 'getUser', and call 'controller.abort()' in the cleanup.
 *   4. In the 'catch', ignore errors whose 'name' is '"AbortError"'. Show any other error.
 *
 * Expected result:
 *   - Closing the panel or switching users during a request logs '→ aborted' for the old request.
 *   - Only the last selected user is ever shown, and no AbortError appears in the UI.
 */
import { useEffect, useState } from 'react';
import { getUser } from '../_shared/fakeApi.js';
import './AbortFetch.css';

function UserPanel({ userId }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);

  // TODO 66-AbortFetch: cancel the request in the effect cleanup with an AbortController; ignore AbortError
  useEffect(() => {
    setStatus('loading');
    getUser(userId, { delay: 1500 })
      .then((data) => {
        console.log(`[66-AbortFetch] showing user ${data.id}`);
        setUser(data);
        setStatus('success');
      })
      .catch((err) => {
        setError(err.message);
        setStatus('error');
      });
  }, [userId]);

  if (status === 'loading') return <div className="AbortFetch__panel">Loading user #{userId}…</div>;
  if (status === 'error') return <div className="AbortFetch__panel AbortFetch__error">Error: {error}</div>;
  return (
    <div className="AbortFetch__panel" data-testid="user-panel">
      <strong>{user.name}</strong> (#{user.id})
      <div>
        {user.role} · {user.city}
      </div>
    </div>
  );
}

function AbortFetch() {
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState(1);

  return (
    <div className="AbortFetch">
      <div className="AbortFetch__controls">
        <button type="button" onClick={() => setOpen((o) => !o)} data-testid="toggle">
          {open ? 'Close panel' : 'Open panel'}
        </button>
        {[1, 2, 3, 4, 5].map((id) => (
          <button
            key={id}
            type="button"
            className={id === userId ? 'AbortFetch__active' : ''}
            onClick={() => setUserId(id)}
          >
            User {id}
          </button>
        ))}
      </div>
      {open && <UserPanel userId={userId} />}
    </div>
  );
}

export default AbortFetch;
