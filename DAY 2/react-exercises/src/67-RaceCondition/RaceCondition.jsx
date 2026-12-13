/*
 * 67-RaceCondition  ·  Always show the user that was clicked last
 * ------------------------------------------------------------------
 * What we learn: Understand why "the last response wins" is not the same as "the last request wins", and make sure the UI always shows the latest selection.
 * Concepts: race conditions, out-of-order responses, ignore flag, abort on change
 *
 * Task:
 *   1. 'getUser' here has a random delay (0.3–2 s), so responses come back in random order.
 *   2. Click users 1 → 2 → 3 → 4 → 5 quickly. Often the page shows a user other than the selected one, and the box turns red ("MISMATCH").
 *   3. Fix the effect so that a response for an old selection is ignored. Use an 'ignore' flag set in the cleanup, or an AbortController.
 *
 * Expected result:
 *   - However fast you click, the details always match the selected user (the box stays green).
 */
import { useEffect, useState } from 'react';
import { getUser } from '../_shared/fakeApi.js';
import './RaceCondition.css';

const USER_IDS = [1, 2, 3, 4, 5, 6, 7, 8];

function RaceCondition() {
  const [selectedId, setSelectedId] = useState(1);
  const [user, setUser] = useState(null);

  // TODO 67-RaceCondition: responses can arrive out of order — ignore stale responses
  useEffect(() => {
    getUser(selectedId).then((data) => {
      setUser(data);
    });
  }, [selectedId]);

  const mismatch = user && user.id !== selectedId;

  return (
    <div className="RaceCondition">
      <div className="RaceCondition__buttons">
        {USER_IDS.map((id) => (
          <button
            key={id}
            type="button"
            className={id === selectedId ? 'RaceCondition__active' : ''}
            onClick={() => setSelectedId(id)}
          >
            {id}
          </button>
        ))}
      </div>
      <div
        className={`RaceCondition__card ${mismatch ? 'RaceCondition__card--bad' : 'RaceCondition__card--ok'}`}
        data-testid="race-card"
      >
        <div>
          Selected: <strong data-testid="selected-id">#{selectedId}</strong>
        </div>
        <div>
          Showing:{' '}
          <strong data-testid="shown-id">{user ? `${user.name} (#${user.id})` : 'loading…'}</strong>
        </div>
        {mismatch && <div className="RaceCondition__warning">⚠ MISMATCH — a stale response overwrote the newer one</div>}
      </div>
    </div>
  );
}

export default RaceCondition;
