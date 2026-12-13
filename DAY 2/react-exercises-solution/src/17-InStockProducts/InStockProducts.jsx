/*
 * 17-InStockProducts  ·  Show only in-stock products, sorted by price   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Derive a new list with 'filter' and 'sort' without changing the original array.
 * Concepts: Array.filter, Array.sort, immutability, derived lists
 *
 * Task:
 *   1. The left column should show only the products that are in stock, sorted by price from low to high, with a count in the heading.
 *   2. The right column shows the original catalog. It must stay in its original order.
 *   3. Bug: the current code calls 'products.sort(...)' directly, so the original catalog is reordered too. 'sort' mutates the array. Fix it.
 *
 * Expected result:
 *   - Left: "In stock (3)": Webcam HD $69, USB-C Hub $89, Studio Monitor $229.
 *   - Right: the catalog in its original order (Studio Monitor first).
 */
import './InStockProducts.css';

const products = [
  { id: 1, name: 'Studio Monitor', price: 229, inStock: true },
  { id: 2, name: 'Gaming Laptop X', price: 2499, inStock: false },
  { id: 3, name: 'USB-C Hub', price: 89, inStock: true },
  { id: 4, name: 'Foldable Z', price: 1899, inStock: false },
  { id: 5, name: 'Webcam HD', price: 69, inStock: true },
];

function InStockProducts() {
  const inStock = products.filter((product) => product.inStock).sort((a, b) => a.price - b.price);

  return (
    <div className="InStockProducts">
      <div>
        <h4>In stock ({inStock.length})</h4>
        <ol data-testid="in-stock">
          {inStock.map((product) => (
            <li key={product.id}>
              {product.name} — ${product.price}
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h4>Original catalog</h4>
        <ol data-testid="catalog">
          {products.map((product) => (
            <li key={product.id}>
              {product.name} {product.inStock ? '' : '(sold out)'}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default InStockProducts;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The code shows all products, and `products.sort()` sorts the shared module-level array *in place*, so the "original" list is reordered too.
 *
 * **Solution:** `const inStock = products.filter((p) => p.inStock).sort((a, b) => a.price - b.price);`. `filter` returns a new array, so sorting it is safe. To sort without filtering, copy first: `[...products].sort(...)`.
 *
 * **React concepts:** Treat props, state and shared data as immutable. Derive display data during render instead of changing the source.
 *
 * **Common mistakes:**
 * - `arr.sort()` and `arr.reverse()` mutate. `map`, `filter`, `slice` and `concat` do not.
 * - `sort()` without a compare function sorts numbers as strings ("100" < "9").
 * - Writing `(a, b) => a.price > b.price`: the compare function must return a number, not a boolean.
 *
 * **Alternatives:** ES2023 `products.toSorted(compare)` returns a sorted copy.
 */
