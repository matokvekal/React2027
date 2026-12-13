/*
 * 48-Composition  ·  Build wrappers that render their children   ✅ SOLUTION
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

function Panel({ title, footer, children }) {
  return (
    <section className="Panel">
      <h4 className="Panel__title">{title}</h4>
      <div className="Panel__body">{children}</div>
      {footer && <div className="Panel__footer">{footer}</div>}
    </section>
  );
}

function SplitLayout({ left, right }) {
  return (
    <div className="SplitLayout">
      <div className="SplitLayout__left">{left}</div>
      <div className="SplitLayout__right">{right}</div>
    </div>
  );
}


export default Composition;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** `Panel` ignores what is nested inside it, and `SplitLayout` ignores its slot props.
 *
 * **Solution:** `function Panel({ title, footer, children })` renders `{children}` and `{footer && <div className="Panel__footer">{footer}</div>}`. `SplitLayout({ left, right })` renders both.
 *
 * **React concepts:** `children` is a regular prop containing the nested JSX. Any prop can hold JSX ("slots"). Composition is React's alternative to inheritance, and it also avoids prop drilling.
 *
 * **Common mistakes:**
 * - Using `props.children` as a function or treating it as an array without `Children` helpers.
 * - Wrapping children in extra `<div>`s that break layouts.
 * - Passing components (`footer={Footer}`) when you mean elements (`footer={<Footer />}`).
 *
 * **Alternatives:** Render props (`renderFooter={() => …}`) when the child needs data from the wrapper.
 */
