/*
 * 42-CartTotal  ·  Fix the cart total that goes out of sync
 * ------------------------------------------------------------------
 * What we learn: Recognise redundant state that can get out of sync, and replace it with values computed during render.
 * Concepts: derived state, single source of truth, Array.reduce
 *
 * Task:
 *   1. Add a few items, change quantities and remove items. The "Items" and "Total" values drift away from the real cart.
 *   2. The bug: 'itemCount' and 'total' are stored in their own states and updated by hand, and some handlers forget to update them.
 *   3. Delete those two states. Compute both values during render from 'cart' with 'reduce'.
 *
 * Expected result:
 *   - "Items" always equals the sum of the quantities, and "Total" always equals the sum of price × quantity, after any combination of actions.
 *   - The component holds only one state: 'cart'.
 */
import { useState } from 'react';
import './CartTotal.css';

const CATALOG = [
  { id: 'kb', name: 'Keyboard', price: 89 },
  { id: 'ms', name: 'Mouse', price: 45.5 },
  { id: 'hub', name: 'USB-C Hub', price: 30 },
];

function CartTotal() {
  const [cart, setCart] = useState([]);
  // TODO 42-CartTotal: these two states duplicate information that is already in `cart` → remove them and derive the values
  const [itemCount, setItemCount] = useState(0);
  const [total, setTotal] = useState(0);

  const addItem = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) return prev.map((item) => (item.id === product.id ? { ...item, qty: Number(item.qty) + 1 } : item));
      return [...prev, { ...product, qty: 1 }];
    });
    setItemCount((n) => n + 1);
    setTotal((t) => t + product.price);
  };

  const changeQty = (id, rawValue) => {
    // allow an empty field while typing; treat it as 0 in the totals
    const qty = rawValue === '' ? '' : Math.max(1, Number(rawValue));
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, qty } : item)));
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="CartTotal">
      <div className="CartTotal__catalog">
        {CATALOG.map((product) => (
          <button key={product.id} type="button" onClick={() => addItem(product)}>
            + {product.name} (${product.price})
          </button>
        ))}
      </div>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            {item.name}
            <input
              type="number"
              min="1"
              value={item.qty}
              aria-label={`${item.name} quantity`}
              onChange={(event) => changeQty(item.id, event.target.value)}
            />
            <button type="button" onClick={() => removeItem(item.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className="CartTotal__summary" data-testid="cart-summary">
        Items: {itemCount} · Total: ${total.toFixed(2)}
      </div>
    </div>
  );
}

export default CartTotal;
