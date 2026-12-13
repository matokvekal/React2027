/*
 * 63-FetchOnClick  ·  Load the products when the button is clicked
 * ------------------------------------------------------------------
 * What we learn: Load data from an API when the user clicks a button (not on mount), with a loading state.
 * Concepts: fetch, async / await, loading state, side effects in event handlers
 *
 * Task:
 *   1. Create a 'products' state ('[]') and a 'loading' state ('false').
 *   2. Write an 'async' click handler: set loading, 'await fetch(URL)', 'await response.json()', save the products, stop loading.
 *   3. While loading, disable the button and show "Loading…". Render the products as a list: name and price.
 *
 * Expected result:
 *   - Clicking "Load products" shows "Loading…" for a moment, then the list of products.
 */
import { useState } from 'react';
import './FetchOnClick.css';

const URL = '/api/products.json';

function FetchOnClick() {
  // TODO 63-FetchOnClick: create states for the products (start with []) and for loading (false)

  // TODO 63-FetchOnClick: write an async handler that fetches URL and saves the result

  return (
    <div className="FetchOnClick">
      <button>Load products</button>
    </div>
  );
}

export default FetchOnClick;
