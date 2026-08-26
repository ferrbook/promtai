// Safe fetch patch for sandboxed browser environments where fetch property might be getter-only
(function() {
  try {
    var origFetch = window.fetch;
    var currentFetch = origFetch;
    Object.defineProperty(window, 'fetch', {
      get: function() { return currentFetch || origFetch; },
      set: function(f) { currentFetch = f; },
      configurable: true,
      enumerable: true
    });
  } catch {
    // Ignore error if descriptor cannot be altered
  }
})();

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
