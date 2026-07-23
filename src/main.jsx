import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import UIGallery from './pages/UIGallery';
import Design from './pages/Design';
import WelcomeScreen from './components/common/WelcomeScreen';
import ErrorBoundary from './components/common/ErrorBoundary';
import { ModalProvider } from './context/ModalContext';
import { initErrorReporter } from './utils/errorHandler';
import './theme.css';
import './styles/layout.css';
import './App.css';
import './pages/home.css';
import './components/common/button.css';
import './components/data-entry/input.css';
import './components/layout/card.css';
import './components/data-display/badge.css';
import './components/data-entry/toggle.css';
import './components/feedback/progress.css';
import './components/navigation/segment.css';
import './components/feedback/Loading.css';
import './components/feedback/Skeleton.css';
import './components/common/ComponentShowcase.css';
import './components/common/Navbar.css';
import './components/navigation/Breadcrumb.css';
import './components/data-display/Avatar.css';
import './components/data-display/Table.css';
import './components/layout/Divider.css';
import './components/feedback/Tooltip.css';
import './components/feedback/Modal.css';
import './components/common/ErrorBoundary.css';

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
              <Route path="design" element={<Design />} />
            </Route>
          </Routes>
        </ErrorBoundary>
      </ModalProvider>
    </BrowserRouter>
  </React.StrictMode>
);
