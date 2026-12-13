/*
 * 03-PageLayout  ·  Split one page into small components   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Break a big JSX block into small components, and use a Fragment ('<>…</>') to return several elements without an extra wrapper.
 * Concepts: component tree, Fragment, valid DOM nesting
 *
 * Task:
 *   1. Extract the header markup into a 'PageHeader' component and the footer markup into a 'PageFooter' component, in the same file.
 *   2. Use them inside 'PageLayout'.
 *   3. 'ScoreCells' returns two '<td>' cells wrapped in a '<div>'. A '<div>' inside a '<tr>' is invalid HTML, and React logs a warning about it. Replace the '<div>' with a Fragment.
 *
 * Expected result:
 *   - The page looks the same as before, but 'PageLayout' is short and readable.
 *   - The table shows 3 rows with name and score columns aligned.
 *   - There is no "cannot be a child of <tr>" warning in the console.
 */
import './PageLayout.css';

const scores = [
  { id: 1, name: 'Noa', score: 92 },
  { id: 2, name: 'Omer', score: 85 },
  { id: 3, name: 'Yael', score: 78 },
];












function PageLayout() {
  return (
    <div className="PageLayout">
      <PageHeader />
      <main className="PageLayout__main">
        <table>
          <tbody>
            {scores.map((row) => (
              <tr key={row.id}>
                <ScoreCells name={row.name} score={row.score} />
              </tr>
            ))}
          </tbody>
        </table>
      </main>
      <PageFooter />
    </div>
  );
}

function ScoreCells({ name, score }) {
  return (
    <>
      <td>{name}</td>
      <td>{score}</td>
    </>
  );
}

function PageHeader() {
  return (
    <header className="PageLayout__header">
      <strong>Scoreboard</strong>
      <span>Season 2026</span>
    </header>
  );
}

function PageFooter() {
  return <footer className="PageLayout__footer">Updated daily · React Workshop</footer>;
}


export default PageLayout;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** One large component mixes header, content and footer. `ScoreCells` wraps `<td>` elements in a `<div>`, which breaks the table layout and triggers a DOM nesting warning.
 *
 * **Solution:** Extract `PageHeader` and `PageFooter`. Return `<>…</>` from `ScoreCells`.
 *
 * **React concepts:** Component composition. A component must return a *single* root, and a Fragment groups children without adding a DOM node. Use `<Fragment key={…}>` when a key is needed inside a list.
 *
 * **Common mistakes:**
 * - Wrapping in `<div>` "because React needs one root": this creates invalid HTML in tables and lists.
 * - Extracting components *inside* another component's body: they are re-created on every render and lose their state.
 *
 * **Alternatives:** Put each component in its own file. That is the usual choice in real projects.
 */
