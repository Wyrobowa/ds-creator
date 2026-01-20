import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App.tsx';

// Global styles
import './index.css';

// Design system styles (foundation -> theme refs -> semantics)
import './styles/ds.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
