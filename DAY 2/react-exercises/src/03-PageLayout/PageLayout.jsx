/*
 * 03-PageLayout  ·  Split one page into small components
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

// TODO 03-PageLayout: return the two cells WITHOUT the wrapping <div> (use a Fragment).
function ScoreCells({ name, score }) {
  return (
    <div>
      <td>{name}</td>
      <td>{score}</td>
    </div>
  );
}

// TODO 03-PageLayout: extract PageHeader and PageFooter components from the markup below.
function PageLayout() {
  return (
    <div className="PageLayout">
      <header className="PageLayout__header">
        <strong>Scoreboard</strong>
        <span>Season 2026</span>
      </header>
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
      <footer className="PageLayout__footer">Updated daily · React Workshop</footer>
    </div>
  );
}

export default PageLayout;
