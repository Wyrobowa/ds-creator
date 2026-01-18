import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App.tsx';

// Global styles and tokens
import './index.css';
import './styles/tokens.css';
import './styles/themes/dark.css';
import './styles/themes/light.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
