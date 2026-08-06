import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './demo/view-transition-demo.css';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
