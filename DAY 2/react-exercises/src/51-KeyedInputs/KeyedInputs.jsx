/*
 * 51-KeyedInputs  ·  Fix the notes that jump to the wrong person
 * ------------------------------------------------------------------
 * What we learn: See how React uses 'key' to match elements between renders, why index keys break stateful lists, and how changing a key resets a component.
 * Concepts: reconciliation, index as key, stable ids, key to reset component state
 *
 * Task:
 *   1. Part 1: type a note next to Alice (e.g. "likes tea"), then click "Add person to top". The note now appears next to the wrong person! The list uses 'key={index}'. Fix it with a stable key.
 *   2. Part 2: select a contact and type in "Edit name". Then select another contact: the draft text stays, because 'ContactEditor' keeps its state when only its props change. Reset it by giving the editor a 'key' that changes with the selected contact.
 *
 * Expected result:
 *   - Part 1: after adding a person to the top, every note stays next to the right person.
 *   - Part 2: switching contacts shows a fresh draft with the new contact's name.
 */
import { useState } from 'react';
import './KeyedInputs.css';

let nextId = 4;

function ContactEditor({ contact }) {
  const [draft, setDraft] = useState(contact.name);
  return (
    <div className="KeyedInputs__editor">
      <label>
        Edit name: <input value={draft} onChange={(event) => setDraft(event.target.value)} data-testid="draft" />
      </label>
      <small>
        Editing contact #{contact.id} ({contact.name})
      </small>
    </div>
  );
}

function KeyedInputs() {
  const [people, setPeople] = useState([
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Carol' },
  ]);
  const [selected, setSelected] = useState(people[0]);

  const addToTop = () => {
    const id = nextId++;
    setPeople((prev) => [{ id, name: `New person #${id}` }, ...prev]);
  };

  return (
    <div className="KeyedInputs">
      <div>
        <h4>Part 1 — notes</h4>
        <button type="button" onClick={addToTop}>
          Add person to top
        </button>
        <ul data-testid="people">
          {/* TODO 51-KeyedInputs (part 1): the index is not a stable identity */}
          {people.map((person, index) => (
            <li key={index}>
              <span>{person.name}</span>
              <input placeholder="note…" aria-label={`note for ${person.name}`} />
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4>Part 2 — reset with key</h4>
        <div className="KeyedInputs__contacts">
          {people.slice(-3).map((person) => (
            <button
              key={person.id}
              type="button"
              className={selected.id === person.id ? 'KeyedInputs__active' : ''}
              onClick={() => setSelected(person)}
            >
              {person.name}
            </button>
          ))}
        </div>
        {/* TODO 51-KeyedInputs (part 2): make the editor start fresh when `selected` changes */}
        <ContactEditor contact={selected} />
      </div>
    </div>
  );
}

export default KeyedInputs;
