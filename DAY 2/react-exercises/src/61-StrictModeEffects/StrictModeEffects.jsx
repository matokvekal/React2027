/*
 * 61-StrictModeEffects  ·  Make the effect survive StrictMode
 * ------------------------------------------------------------------
 * What we learn: Understand why effects run twice in development, and write effects whose cleanup undoes exactly what the setup did.
 * Concepts: StrictMode, effect double-invocation, idempotent effects, cleanup symmetry
 *
 * Task:
 *   1. Tick "Open chat". The server log shows two connections, and "active connections" is 2.
 *   2. This is StrictMode: in development React mounts, unmounts and mounts again to check that your effect cleans up. Here there is no cleanup, so the first connection leaks.
 *   3. Switch rooms and close the chat: the count keeps growing. Add the missing cleanup ('connection.disconnect()').
 *   4. Question: would this bug exist in production, where StrictMode does not double-mount? (Yes: switching rooms and closing the chat also leak.)
 *
 * Expected result:
 *   - With the chat open, exactly 1 active connection (the log shows connect → disconnect → connect).
 *   - Switching rooms keeps it at 1. Closing the chat brings it to 0.
 */
import { useEffect, useState } from 'react';
import { createConnection, useConnectionLog, clearLog } from './chatServer.js';
import './StrictModeEffects.css';

const ROOMS = ['general', 'react', 'random'];

function ChatRoom({ roomId }) {
  useEffect(() => {
    const connection = createConnection(roomId, 'you');
    connection.connect();
    // TODO 61-StrictModeEffects: the effect never cleans up after itself
  }, [roomId]);

  return (
    <p>
      Connected UI for <strong>#{roomId}</strong>
    </p>
  );
}

function StrictModeEffects() {
  const [open, setOpen] = useState(false);
  const [roomId, setRoomId] = useState('general');
  const { log, active } = useConnectionLog();

  return (
    <div className="StrictModeEffects">
      <div className="StrictModeEffects__controls">
        <label>
          <input type="checkbox" checked={open} onChange={(event) => setOpen(event.target.checked)} data-testid="open" /> Open
          chat
        </label>
        <select value={roomId} onChange={(event) => setRoomId(event.target.value)} data-testid="room">
          {ROOMS.map((room) => (
            <option key={room}>{room}</option>
          ))}
        </select>
        <button type="button" onClick={clearLog}>
          Clear log
        </button>
      </div>
      {open && <ChatRoom roomId={roomId} />}
      <div className="StrictModeEffects__server">
        Active connections: <strong data-testid="active">{active}</strong>
        <ul>
          {log.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default StrictModeEffects;
