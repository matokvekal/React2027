/*
 * 08-FlexCards  ·  Make a responsive row of cards   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Build a responsive card layout that wraps without media queries, and pin a footer to the bottom of each card.
 * Concepts: flex-wrap, flex: grow shrink basis, flex-direction: column, margin-top: auto
 *
 * Task:
 *   1. In 'FlexCards.css', make '.FlexCards__row' a wrapping flex container with a 12px 'gap'.
 *   2. Each card should grow and shrink from a base width of 160px: 'flex: 1 1 160px'.
 *   3. Make each card a column flex container, and push '.FlexCards__footer' to the bottom with 'margin-top: auto'. Cards have different text lengths, but all the buttons must line up.
 *
 * Expected result:
 *   - On a wide window the boxs share a row. On a narrow window they wrap onto new lines and fill the width.
 *   - All cards in a row have the same height, and all the "Buy" buttons line up at the bottom.
 */
import './FlexCards.css';

const plans = [
  { id: 'free', name: 'Free', price: '$0', text: 'Basic features for personal projects.' },
  { id: 'pro', name: 'Pro', price: '$12', text: 'Everything in Free, plus private repositories, unlimited previews and priority email support.' },
  { id: 'team', name: 'Team', price: '$29', text: 'Shared workspaces and roles.' },
  { id: 'enterprise', name: 'Enterprise', price: 'Call us', text: 'SSO, audit logs, a dedicated success manager and a custom SLA for large organisations.' },
];

function FlexCards() {
  return (
    <div className="FlexCards__row">
      {plans.map((plan) => (
        <div key={plan.id} className="FlexCards__card">
          <h4>{plan.name}</h4>
          <strong>{plan.price}</strong>
          <p>{plan.text}</p>
          <div className="FlexCards__footer">
            <button type="button">Buy</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FlexCards;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The cards stack in a single column. The buttons sit at different heights because the descriptions have different lengths.
 *
 * **Solution:** The row gets `display:flex; flex-wrap:wrap; gap:12px`. Each card gets `flex:1 1 160px; display:flex; flex-direction:column`. The footer gets `margin-top:auto`.
 *
 * **React concepts:** Rendering a list of styled cards from data with `map` (preview of section 4).
 *
 * **Common mistakes:**
 * - A fixed `width` on the boxs, which makes them unresponsive.
 * - Forgetting `flex-direction: column`: then `margin-top:auto` pushes the footer to the *right*, not down.
 * - Using `height: 100%` hacks to align the buttons.
 *
 * **Alternatives:** `display:grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr))` gives the same responsive grid.
 */
