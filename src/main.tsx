import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Dismiss the HTML loading screen once React has mounted
const loader = document.getElementById('tvk-loader');
if (loader) {
  // Small delay so the first React frame is visible before fade
  setTimeout(() => {
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 450);
  }, 100);
}
