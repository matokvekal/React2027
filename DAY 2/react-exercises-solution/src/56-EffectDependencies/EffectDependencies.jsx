/*
 * 56-EffectDependencies  ·  Fix the chat room that never reconnects   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Know when an effect re-runs (no array / '[]' / '[a, b]'), and fix a bug caused by a missing dependency.
 * Concepts: dependency array, missing dependencies, exhaustive-deps lint rule, no deps vs [] vs [a, b]
 *
 * Task:
 *   1. Part 1 (observe): click "Re-render" and change the room. Watch the three '[56-EffectDependencies]' console logs: which effect runs when?
 *   2. Part 2 (bug): 'ChatRoom' connects to the room as the current user. Change the room: it reconnects. Change the user: nothing happens, and the server still has the old name.
 *   3. The effect uses 'user' but doesn't list it in its dependencies. Run 'npm run lint' to see the 'react-hooks/exhaustive-deps' warning. Add the missing dependency.
 *
 * Expected result:
 *   - Changing the user disconnects the old user and connects the new one in the server log.
 *   - The server always has exactly 1 active connection (StrictMode briefly connects twice, but the cleanup keeps the count right).
 */
import { useEffect, useState } from 'react';
import { createConnection, useConnectionLog, clearLog } from './chatServer.js';
import './EffectDependencies.css';

const ROOMS = ['general', 'react', 'random'];
const USERS = ['Dana', 'Omer', 'Yael'];

function ChatRoom({ roomId, user }) {
  useEffect(() => {
    const connection = createConnection(roomId, user);
    connection.connect();
    return () => connection.disconnect();
  }, [roomId, user]);

  return (
    <p>
      Chat UI for <strong>#{roomId}</strong> as <strong>{user}</strong>
    </p>
  );
}


function EffectDependencies() {
  const [roomId, setRoomId] = useState('general');
  const [user, setUser] = useState('Dana');
  const [renders, setRenders] = useState(0);
  const { log, active } = useConnectionLog();

  // Part 1 — observe when each effect runs:
  useEffect(() => {
    console.log('[56-EffectDependencies] effect with NO dependency array → after every render');
  });
  useEffect(() => {
    console.log('[56-EffectDependencies] effect with [] → once after mount');
  }, []);
  useEffect(() => {
    console.log(`[56-EffectDependencies] effect with [roomId] → room is now ${roomId}`);
  }, [roomId]);

  return (
    <div className="EffectDependencies">
      <div className="EffectDependencies__controls">
        <label>
          Room{' '}
          <select value={roomId} onChange={(event) => setRoomId(event.target.value)} data-testid="room">
            {ROOMS.map((room) => (
              <option key={room}>{room}</option>
            ))}
          </select>
        </label>
        <label>
          User{' '}
          <select value={user} onChange={(event) => setUser(event.target.value)} data-testid="user">
            {USERS.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => setRenders((n) => n + 1)}>
          Re-render ({renders})
        </button>
        <button type="button" onClick={clearLog}>
          Clear log
        </button>
      </div>
      <ChatRoom roomId={roomId} user={user} />
      <div className="EffectDependencies__server">
        <strong>Server log</strong> · active connections: <span data-testid="active">{active}</span>
        <ul data-testid="log">
          {log.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default EffectDependencies;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The effect reads `user` but lists only `[roomId]`. When `user` changes, React has no reason to re-run the effect, so the connection keeps the stale user. This is a stale value through a missing dependency.
 *
 * **Solution:** `[roomId, user]`. List **every** reactive value (props, state, and values derived from them) that the effect reads. The `exhaustive-deps` lint rule finds them.
 *
 * **React concepts:**
 * - no array: runs after **every** render
 * - `[]`: runs once after mount (twice in StrictMode development)
 * - `[a, b]`: runs after mount and whenever `a` or `b` changes (compared with `Object.is`)
 *
 * The cleanup always runs before the next run.
 *
 * **Common mistakes:**
 * - Silencing the lint rule with `// eslint-disable-next-line`: it hides real bugs.
 * - Adding objects or functions created during render as dependencies, which causes infinite re-runs (57-EffectLoops).
 * - Thinking `[]` means "componentDidMount". It means "depends on nothing".
 *
 * **Alternatives:** If a value should *not* trigger a reconnect, read it with `useEffectEvent` (React 19.2+) or a ref.
 */
