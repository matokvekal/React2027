/*
 * 68-RefDom  ·  Focus and scroll with useRef   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Get a reference to a DOM node with 'useRef' and the 'ref' attribute, and call imperative browser APIs (focus, select, scroll) on it.
 * Concepts: useRef, ref attribute, imperative DOM APIs, refs + effects
 *
 * Task:
 *   1. Create 'inputRef' with 'useRef(null)' and attach it: '<input ref={inputRef} />'.
 *   2. "Focus" calls 'inputRef.current.focus()'. "Select all" calls 'inputRef.current.select()'.
 *   3. Create 'messagesRef' for the scrollable messages box. "Scroll to bottom" sets 'scrollTop = scrollHeight'.
 *   4. Bonus: scroll to the bottom automatically whenever a message is added. Use an effect with '[messages.length]'.
 *   5. Don't use 'document.getElementById' or 'querySelector'. Why do they break when a component is rendered twice on the page?
 *
 * Expected result:
 *   - "Focus" puts the cursor in the input. "Select all" highlights its text.
 *   - "Add message" appends a message, and the box scrolls to show it.
 */
import { useState } from 'react';
import { useEffect, useRef } from 'react';
import './RefDom.css';

const INITIAL = Array.from({ length: 6 }, (_, i) => ({ id: i + 1, text: `Message ${i + 1}` }));
function RefDom() {
  const [messages, setMessages] = useState(INITIAL);
  const inputRef = useRef(null);
  const messagesRef = useRef(null);

  const focusInput = () => inputRef.current.focus();
  const selectAll = () => inputRef.current.select();
  const scrollToBottom = () => {
    const box = messagesRef.current;
    box.scrollTop = box.scrollHeight;
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages.length]);

  const addMessage = () => setMessages((prev) => [...prev, { id: prev.length + 1, text: `Message ${prev.length + 1}` }]);

  return (
    <div className="RefDom">
      <div className="RefDom__row">
        <input ref={inputRef} defaultValue="Select me!" data-testid="ref-input" />
        <button type="button" onClick={focusInput}>
          Focus
        </button>
        <button type="button" onClick={selectAll}>
          Select all
        </button>
      </div>
      <div className="RefDom__messages" ref={messagesRef} data-testid="messages">
        {messages.map((m) => (
          <div key={m.id} className="RefDom__message">
            {m.text}
          </div>
        ))}
      </div>
      <div className="RefDom__row">
        <button type="button" onClick={addMessage}>
          Add message
        </button>
        <button type="button" onClick={scrollToBottom}>
          Scroll to bottom
        </button>
      </div>
    </div>
  );
}

export default RefDom;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The buttons can't reach the DOM nodes.
 *
 * **Solution:** `const inputRef = useRef(null)` and `<input ref={inputRef} />`, then `inputRef.current.focus()` / `.select()`. For the box: `messagesRef.current.scrollTop = messagesRef.current.scrollHeight`, called from the handler and from `useEffect(..., [messages.length])`.
 *
 * **React concepts:** `ref.current` is set *after* the DOM node is created (commit) and reset to `null` on unmount. Don't read refs during render. Use them in handlers and effects. Refs are the escape hatch for imperative APIs: focus, selection, scrolling, media playback and measurements.
 *
 * **Common mistakes:**
 * - `ref.current.focus()` during render, when `current` is still `null`.
 * - `document.getElementById`: global, breaks with multiple instances, and not React-aware.
 * - `scrollIntoView` on the last message also scrolls the *whole page*. Setting `scrollTop` on the container is local.
 *
 * **Alternatives:** `autoFocus` for focus on mount. A callback ref `ref={(node) => node?.focus()}`. In React 19, `ref` is a regular prop on function components, so there is no `forwardRef`.
 */
