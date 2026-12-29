import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/shell/installErrorDialog';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import { router } from '@/shell/router';
import { installAutoUpdate } from '@/pwa/autoUpdate';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('The #root element is missing from index.html.');
}

createRoot(rootElement).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
installAutoUpdate();
