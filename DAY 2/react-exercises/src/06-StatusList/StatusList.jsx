/*
 * 06-StatusList  ·  Give each order a class by its status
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
        // TODO 06-StatusList: add the status class, and styles.urgent when the order is urgent
        <li key={order.id} className={styles.item}>
          {order.label} <small>({order.status})</small>
        </li>
      ))}
    </ul>
  );
}

export default StatusList;
