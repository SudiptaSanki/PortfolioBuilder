import React from 'react';
import { createRoot } from 'react-dom/client';
import './fonts.css';
import './styles/tokens.css';
import './styles/app.css';
import './styles/dialog.css';
import './styles/fallback.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
