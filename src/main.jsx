import React from 'react';
import { createRoot } from 'react-dom/client';

// Self-hosted fonts (bundled at build time — no runtime CDN).
// Newsreader = editorial Tiempos/Copernicus substitute. Inter = StyreneB substitute.
import '@fontsource/newsreader/400.css';
import '@fontsource/newsreader/500.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';

import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
