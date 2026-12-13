/*
 * 37-EmployeesTable  ·  Delete and sort the employees table   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Render a table from an array, delete rows immutably, and sort by a column without mutating state.
 * Concepts: tables from arrays, filter to delete, sort a copy, derived data
 *
 * Task:
 *   1. Keep the employees in state.
 *   2. Render one '<tr>' per employee (with a 'key'), and a Delete button that removes it with 'filter'.
 *   3. Clicking a column header sorts by that column. Keep only 'sortBy' in state and sort a copy ('[...employees].sort(...)') during render.
 *
 * Expected result:
 *   - Delete removes the row and updates the count. Clicking "age" sorts from youngest to oldest.
 */
import { useState } from 'react';
import './EmployeesTable.css';

const DATA = [
  { id: 1, name: 'John Doe', age: 30, city: 'New York' },
  { id: 2, name: 'Jane Smith', age: 25, city: 'Los Angeles' },
  { id: 3, name: 'Dana Cohen', age: 41, city: 'Tel Aviv' },
  { id: 4, name: 'Avi Levi', age: 35, city: 'Haifa' },
  { id: 5, name: 'Maya Katz', age: 28, city: 'Eilat' },
];

const COLUMNS = ['name', 'age', 'city'];

function EmployeesTable() {
  const [employees, setEmployees] = useState(DATA);
  const [sortBy, setSortBy] = useState(null);

  let rows = employees;
  if (sortBy) rows = [...employees].sort((a, b) => (a[sortBy] > b[sortBy] ? 1 : -1));

  return (
    <div className="EmployeesTable">
      <table>
        <thead>
          <tr>
            {COLUMNS.map((col) => (
              <th key={col} onClick={() => setSortBy(col)} className={sortBy === col ? 'sorted' : ''}>
                {col} {sortBy === col && '▲'}
              </th>
            ))}
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((emp) => (
            <tr key={emp.id}>
              {COLUMNS.map((col) => (
                <td key={col}>{emp[col]}</td>
              ))}
              <td>
                <button onClick={() => setEmployees(employees.filter((e) => e.id !== emp.id))}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>{employees.length} employees</p>
    </div>
  );
}

export default EmployeesTable;

/*
 * ===== TEACHER NOTES =====
 * **Solution:** `employees` in state (delete with `filter`), and `sortBy` in state. The sorted rows are **derived** during render
 * with `[...employees].sort(...)`: copy first, because `sort` mutates the array.
 *
 * **Common mistakes:**
 * - `employees.sort(...)` directly: mutates state, React may not re-render.
 * - Storing the sorted array in a second state: it gets out of sync after a delete.
 */
