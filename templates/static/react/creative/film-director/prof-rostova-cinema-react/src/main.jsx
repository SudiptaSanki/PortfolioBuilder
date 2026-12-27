import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './fonts.css';
import './styles/base.css';
import './styles/home.css';
import './styles/seminars.css';
import './styles/lab.css';
import './styles/screenings.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
