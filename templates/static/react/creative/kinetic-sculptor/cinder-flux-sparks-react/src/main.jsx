import React from 'react';
import { createRoot } from 'react-dom/client';
import './fonts.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/commissions.css';
import './styles/process.css';
import './styles/index.css';
import './styles/inquiry.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
