/*
 * 16-ProductList  ·  Render the products with stable keys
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
      {/* TODO 16-ProductList: add a stable key, the category badge and a formatted price */}
      {products.map((product) => (
        <li>
          {product.name} — {product.price}
        </li>
      ))}
    </ul>
  );
}

export default ProductList;
