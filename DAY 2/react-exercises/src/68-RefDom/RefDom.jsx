/*
 * 68-RefDom  ·  Focus and scroll with useRef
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
import './RefDom.css';

const INITIAL = Array.from({ length: 6 }, (_, i) => ({ id: i + 1, text: `Message ${i + 1}` }));

function RefDom() {
  const [messages, setMessages] = useState(INITIAL);
  // TODO 68-RefDom: create refs for the input and for the messages box

  const focusInput = () => {
    // TODO 68-RefDom
  };
  const selectAll = () => {
    // TODO 68-RefDom
  };
  const scrollToBottom = () => {
    // TODO 68-RefDom
  };

  const addMessage = () => setMessages((prev) => [...prev, { id: prev.length + 1, text: `Message ${prev.length + 1}` }]);

  return (
    <div className="RefDom">
      <div className="RefDom__row">
        <input defaultValue="Select me!" data-testid="ref-input" />
        <button type="button" onClick={focusInput}>
          Focus
        </button>
        <button type="button" onClick={selectAll}>
          Select all
        </button>
      </div>
      <div className="RefDom__messages" data-testid="messages">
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
