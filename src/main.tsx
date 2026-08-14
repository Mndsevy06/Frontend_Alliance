import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
// Force unregister any lingering service workers from previous PWA setups
// to fix the ERR_CACHE_OPERATION_NOT_SUPPORTED error on video range requests.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    for (const registration of registrations) {
      registration.unregister();
      console.log('Unregistered ghost service worker:', registration);
    }
  }).catch((err) => console.warn('Service Worker unregistration failed: ', err));
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
