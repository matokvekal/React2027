/*
 * 37-EmployeesTable  ·  Delete and sort the employees table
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
  // TODO 37-EmployeesTable: keep the employees in state, and a `sortBy` state (null or a column name)
  const employees = DATA;

  return (
    <div className="EmployeesTable">
      <table>
        <thead>
          <tr>
            {COLUMNS.map((col) => (
              // TODO 37-EmployeesTable: clicking a header sorts by that column
              <th key={col}>{col}</th>
            ))}
            <th></th>
          </tr>
        </thead>
        <tbody>
          {/* TODO 37-EmployeesTable: render one row per employee, with a Delete button that removes it */}
        </tbody>
      </table>
      <p>{employees.length} employees</p>
    </div>
  );
}

export default EmployeesTable;
