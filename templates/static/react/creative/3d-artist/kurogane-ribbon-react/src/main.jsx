import React from 'react';
import { createRoot } from 'react-dom/client';
import './fonts.css';
import './styles/base.css';
import './styles/ribbon.css';
import './styles/index-sheet.css';
import './styles/modal.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
