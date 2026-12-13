/*
 * 16-ProductList  ·  Render the products with stable keys   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Render an array of objects, pick a stable unique 'key' from the data, and format values for display.
 * Concepts: map over objects, key, formatting values
 *
 * Task:
 *   1. Open the console: React warns that list children are missing a 'key'.
 *   2. Fix it with a stable key from the data. Which field is unique?
 *   3. Show each product as: name, category badge, and price with 2 decimals ('toFixed(2)'), for example "$1299.00".
 *
 * Expected result:
 *   - 5 products are shown with their category badge and price, for example "UltraBook 13 · Laptops · $1299.00".
 *   - There is no key warning in the console.
 */
import './ProductList.css';

const products = [
  { id: 'p-1', name: 'UltraBook 13', category: 'Laptops', price: 1299 },
  { id: 'p-2', name: 'Wireless Earbuds', category: 'Audio', price: 129.5 },
  { id: 'p-3', name: 'USB-C Hub', category: 'Accessories', price: 45 },
  { id: 'p-4', name: '4K Monitor 27', category: 'Monitors', price: 499.99 },
  { id: 'p-5', name: 'Pixel Pro', category: 'Phones', price: 999 },
];

function ProductList() {
  return (
    <ul className="ProductList">
      {products.map((product) => (
        <li key={product.id}>
          <span>{product.name}</span>
          <span className="ProductList__badge">{product.category}</span>
          <span className="ProductList__price">${product.price.toFixed(2)}</span>
        </li>
      ))}
    </ul>
  );
}

export default ProductList;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** The list items have no `key`, and the price is shown unformatted (no category, no decimals).
 *
 * **Solution:** `key={product.id}` and `${product.price.toFixed(2)}`.
 *
 * **React concepts:** Keys identify items across renders. They must be unique among siblings and *stable*. Database ids are ideal.
 *
 * **Common mistakes:**
 * - `key={product.name}` when names can repeat.
 * - Putting the `key` on the inner element instead of the outermost element returned by `map`.
 * - Trying to read `props.key` in the child: `key` is not passed down as a prop.
 *
 * **Alternatives:** `Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)` for real currency formatting.
 */
