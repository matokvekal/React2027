import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// StrictMode is ON on purpose: in development React renders twice and runs effects
// mount → unmount → mount, to expose impure renders and missing cleanups.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
