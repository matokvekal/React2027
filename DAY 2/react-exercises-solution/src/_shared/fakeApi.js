/*
 * A tiny fake REST API for the workshop.
 * It reads the static JSON files in /public/api with the real fetch(),
 * then adds an artificial network delay. It supports AbortSignal and simulated failures,
 * so loading states, race conditions and aborts can be practised offline.
 *
 * Every call is logged to the console:  [fakeApi] GET ... → 200 / aborted / error
 */

export function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('The operation was aborted.', 'AbortError'));
      return;
    }
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(new DOMException('The operation was aborted.', 'AbortError'));
      },
      { once: true },
    );
  });
}

const randomDelay = (min, max) => Math.round(min + Math.random() * (max - min));

async function request(label, url, { signal, delay }) {
  const started = performance.now();
  console.log(`[fakeApi] GET ${label} … (${delay} ms)`);
  try {
    await sleep(delay, signal);
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log(`[fakeApi] GET ${label} → 200 (${Math.round(performance.now() - started)} ms)`);
    return data;
  } catch (error) {
    console.log(`[fakeApi] GET ${label} → ${error.name === 'AbortError' ? 'aborted' : 'error: ' + error.message}`);
    throw error;
  }
}

/** GET /users → array of users. */
export function getUsers({ signal, delay = 500 } = {}) {
  return request('/users', '/api/users.json', { signal, delay });
}

/**
 * GET /users/:id → one user.
 * By default the delay is RANDOM (300–2000 ms) so responses can arrive out of order.
 */
export async function getUser(id, { signal, delay = randomDelay(300, 2000) } = {}) {
  const users = await request(`/users/${id}`, '/api/users.json', { signal, delay });
  const user = users.find((u) => u.id === Number(id));
  if (!user) throw new Error(`User ${id} not found`);
  return user;
}

/**
 * GET /products?scenario=… → array of products.
 * scenario: 'success' | 'empty' | 'error' | 'slow'
 */
export async function getProducts({ signal, scenario = 'success' } = {}) {
  const delay = scenario === 'slow' ? 3000 : 800;
  const url = scenario === 'empty' ? '/api/empty.json' : '/api/products.json';
  if (scenario === 'error') {
    await sleep(delay, signal);
    console.log('[fakeApi] GET /products → error: HTTP 500');
    throw new Error('HTTP 500 — Internal Server Error');
  }
  return request(`/products (${scenario})`, url, { signal, delay });
}

/** GET /products/search?q=… → products whose name contains q (case-insensitive). */
export async function searchProducts(query, { signal, delay = randomDelay(300, 900) } = {}) {
  const products = await request(`/products/search?q=${query}`, '/api/products.json', { signal, delay });
  const q = query.trim().toLowerCase();
  return products.filter((p) => p.name.toLowerCase().includes(q));
}
