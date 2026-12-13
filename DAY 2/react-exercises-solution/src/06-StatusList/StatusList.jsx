/*
 * 06-StatusList  ·  Give each order a class by its status   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: 'className' is just a string, so we can build it with a template literal.
 * Concepts: CSS Modules, conditional className
 *
 * Task:
 *   1. Every order already has 'styles.item'. Also give it the class of its status.
 *      Hint: the status is 'paid', 'pending' or 'failed', and the CSS file has a class
 *      with the same name, so 'styles[order.status]' gives you the right one.
 *      Combine two classes with a template literal and a space:
 *        className={`${styles.item} ${styles[order.status]}`}
 *   2. When 'order.urgent' is true, also add 'styles.urgent'.
 *      Hint: use a ternary  →  order.urgent ? styles.urgent : ''
 *
 * Expected result:
 *   - Paid orders are green, pending ones are orange and failed ones are red.
 *   - Urgent orders also have a bold left border and a ⚡ icon (from CSS).
 */
import styles from './StatusList.module.css';

const orders = [
  { id: 101, label: 'Order #101 — Keyboard', status: 'paid', urgent: false },
  { id: 102, label: 'Order #102 — Monitor', status: 'pending', urgent: true },
  { id: 103, label: 'Order #103 — Webcam', status: 'failed', urgent: false },
  { id: 104, label: 'Order #104 — Laptop', status: 'paid', urgent: true },
  { id: 105, label: 'Order #105 — Mouse', status: 'pending', urgent: false },
];

function StatusList() {
  return (
    <ul className={styles.list}>
      {orders.map((order) => (
        <li
          key={order.id}
          className={`${styles.item} ${styles[order.status]} ${order.urgent ? styles.urgent : ''}`}
        >
          {order.label} <small>({order.status})</small>
        </li>
      ))}
    </ul>
  );
}

export default StatusList;

/*
 * ===== TEACHER NOTES =====
 * **Problem:** All orders look the same: only the base class is applied.
 *
 * **Solution:** Build the className with a template literal:
 *   `${styles.item} ${styles[order.status]} ${order.urgent ? styles.urgent : ''}`
 *
 * **React concepts:** `className` is a normal string, so plain JavaScript builds it.
 * `styles[order.status]` is a normal object lookup: when status is 'paid' it is the same as `styles.paid`.
 *
 * **Common mistakes:**
 * - Writing `className="paid"`: CSS Module class names are renamed (hashed), so always use `styles.paid`.
 * - Forgetting the space between class names: `${a}${b}` sticks them together into one wrong class.
 * - Using `order.urgent && styles.urgent` inside the template: when false it adds the text "false". Use a ternary with ''.
 *
 * **Going further (optional):** The `clsx` npm package does the same job for many conditions.
 */
