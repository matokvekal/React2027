/*
 * 56-EffectDependencies  ·  Fix the chat room that never reconnects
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
  // TODO 56-EffectDependencies: this effect reads `user` too — fix the dependency array
  useEffect(() => {
    const connection = createConnection(roomId, user);
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]); // eslint-disable-line react-hooks/exhaustive-deps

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
