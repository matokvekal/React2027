/*
 * 48-Composition  ·  Build wrappers that render their children
 * ------------------------------------------------------------------
 * What we learn: Build generic wrapper components that render whatever the parent puts inside them ('children') or passes as JSX props.
 * Concepts: props.children, composition, slot props (JSX as props)
 *
 * Task:
 *   1. 'Panel' always shows "Panel content goes here". Make it render its 'children' instead.
 *   2. Add an optional 'footer' prop that holds JSX. Render it in '.Panel__footer' only when it is provided.
 *   3. 'SplitLayout' must render its 'left' and 'right' props (slots) side by side.
 *
 * Expected result:
 *   - The first panel shows the paragraph and list passed between its tags.
 *   - The second panel shows a form, and a footer with a "Save" button.
 *   - The split layout shows the "Sidebar" panel on the left and the "Content" panel on the right.
 */
import './Composition.css';

// TODO 48-Composition: render `children` (and the optional `footer`) instead of the placeholder text
function Panel({ title }) {
  return (
    <section className="Panel">
      <h4 className="Panel__title">{title}</h4>
      <div className="Panel__body">Panel content goes here</div>
    </section>
  );
}

// TODO 48-Composition: render the `left` and `right` slots side by side
function SplitLayout() {
  return <div className="SplitLayout">Split layout</div>;
}

function Composition() {
  return (
    <div className="Composition">
      <Panel title="About">
        <p>Panels can contain anything.</p>
        <ul>
          <li>Text</li>
          <li>Lists</li>
        </ul>
      </Panel>

      <Panel
        title="Settings"
        footer={
          <button type="button" onClick={() => console.log('[48-Composition] save')}>
            Save
          </button>
        }
      >
        <label>
          Nickname <input placeholder="dana" />
        </label>
      </Panel>

      <SplitLayout
        left={<Panel title="Sidebar">Navigation</Panel>}
        right={<Panel title="Content">Main area</Panel>}
      />
    </div>
  );
}

export default Composition;
