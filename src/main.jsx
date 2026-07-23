import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import UIGallery from './pages/ui-gallery/UIGallery';
import WelcomeScreen from './components/WelcomeScreen';
import ErrorBoundary from './components/ErrorBoundary';
import { ModalProvider } from './context/ModalContext';
import { initErrorReporter } from './utils/errorHandler';
import './theme.css';
import './App.css';
import './components/button.css';
import './components/input.css';
import './components/card.css';
import './components/badge.css';
import './components/toggle.css';
import './components/progress.css';
import './components/segment.css';
import './components/Loading.css';
import './components/Skeleton.css';
import './components/ComponentShowcase.css';
import './components/Navbar.css';
import './components/Breadcrumb.css';
import './components/Avatar.css';
import './components/Table.css';
import './components/Divider.css';
import './components/Tooltip.css';
import './components/Modal.css';
import './components/ErrorBoundary.css';

// ============== 初始化错误捕获 ==============
initErrorReporter({
  apiEndpoint: import.meta.env.VITE_ERROR_API || '/api/errors/report',
  enabled: true,
  maxErrorsPerSession: 50,
  batchSize: 10,
});

// ============== 初始化主题 ==============
(function initTheme() {
  const html = document.documentElement;
  html.classList.remove('theme-light', 'theme-dark');
  try {
    const saved = localStorage.getItem('wmsui-theme');
    if (saved === 'dark') html.classList.add('theme-dark');
    else if (saved === 'light') html.classList.add('theme-light');
    else if (window.matchMedia('(prefers-color-scheme: dark)').matches) html.classList.add('theme-dark');
    else html.classList.add('theme-light');
  } catch {
    html.classList.add('theme-light');
  }
})();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ModalProvider>
        <ErrorBoundary level="page">
          <WelcomeScreen />
          <Routes>
            <Route path="/" element={<App />}>
              <Route index element={<Home />} />
              <Route path="coms" element={<UIGallery />} />
            </Route>
          </Routes>
        </ErrorBoundary>
      </ModalProvider>
    </BrowserRouter>
  </React.StrictMode>
);
