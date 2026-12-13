/*
 * 18-Categories  ·  Render categories with their products inside   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Render a two-level list with a 'map' inside a 'map', with keys at every level, and hide empty groups.
 * Concepts: nested map, keys at every level, filter before map
 *
 * Task:
 *   1. For every category, render its name and the number of products: "Audio (2)".
 *   2. Under each category, render a nested '<ul>' with its products.
 *   3. Skip categories that have no products. Use 'filter' before 'map'.
 *   4. Every list level needs its own 'key'.
 *
 * Expected result:
 *   - You see Laptops (2), Audio (2) and Accessories (3) with their products nested below them.
 *   - "Cameras" (empty) is not shown.
 *   - There are no key warnings in the console.
 */
import './Categories.css';

const categories = [
  {
    id: 'c1',
    name: 'Laptops',
    products: [
      { id: 'p1', name: 'UltraBook 13' },
      { id: 'p2', name: 'ProBook 15' },
    ],
  },
  { id: 'c2', name: 'Cameras', products: [] },
  {
    id: 'c3',
    name: 'Audio',
    products: [
      { id: 'p1', name: 'Wireless Earbuds' },
      { id: 'p2', name: 'Bluetooth Speaker' },
    ],
  },
  {
    id: 'c4',
    name: 'Accessories',
    products: [
      { id: 'p1', name: 'Mechanical Keyboard' },
      { id: 'p2', name: 'Wireless Mouse' },
      { id: 'p3', name: 'Laptop Stand' },
    ],
  },
];

function Categories() {
  return (
    <ul className="Categories">
      {categories
        .filter((category) => category.products.length > 0)
        .map((category) => (
          <li key={category.id}>
            <strong>
              {category.name} ({category.products.length})
            </strong>
            <ul>
              {category.products.map((product) => (
                <li key={product.id}>{product.name}</li>
              ))}
            </ul>
          </li>
        ))}
    </ul>
  );
}

export default Categories;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** Only a placeholder is rendered. The data is two levels deep.
 *
 * **Solution:** `categories.filter((c) => c.products.length > 0).map((c) => <li key={c.id}>… <ul>{c.products.map((p) => <li key={p.id}>…)}</ul></li>)`.
 *
 * **React concepts:** `map` calls can nest freely. Keys only need to be unique *among siblings*, so product ids may repeat across categories.
 *
 * **Common mistakes:**
 * - Putting the inner `<ul>` outside the parent `<li>`, which creates invalid list markup.
 * - Forgetting the key on the inner list.
 * - Using `categories.length` instead of `category.products.length`.
 *
 * **Alternatives:** Extract a `CategoryItem` component to keep the JSX flat and readable.
 */
