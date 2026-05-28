import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';

const routerBaseName = import.meta.env.BASE_URL === './' ? '/' : import.meta.env.BASE_URL;
const serviceWorkerPath = `${import.meta.env.BASE_URL}sw.js`;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={routerBaseName}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(serviceWorkerPath).catch((error) => {
      console.warn('UNSTOR offline worker registration failed:', error);
    });
  });
}
