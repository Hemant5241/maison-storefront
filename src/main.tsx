import { MotionConfig } from 'framer-motion';
import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { AppProviders } from './context/AppProviders';
import './styles/index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element #root not found');
}

const root = createRoot(rootElement);
flushSync(() => {
  root.render(
    <StrictMode>
      <BrowserRouter useTransitions={false}>
        <AppProviders>
          <MotionConfig reducedMotion="user">
            <App />
          </MotionConfig>
        </AppProviders>
      </BrowserRouter>
    </StrictMode>,
  );
});
