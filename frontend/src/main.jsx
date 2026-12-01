import React from 'react';
import { createRoot } from 'react-dom/client';
import { AUTHOR_SIGNATURE } from '@jessica-barranco/shared';
import './styles/base.css';
import App from './App.jsx';

console.log(
  `%c🏛️ Portal Barranco · Desarrollado por ${AUTHOR_SIGNATURE} | GitHub: ROMA147258`,
  'background:#126EA1;color:#FFBF08;font-weight:800;padding:4px 10px;border-radius:6px;'
);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
