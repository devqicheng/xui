// ============================================================
// main.jsx — 应用入口
// 宪章 3.1：入口文件负责挂载；路由见 routes.jsx；
// 全局样式统一在此引入；主题初始化走 appStore（宪章 4.3）。
// ============================================================
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { initErrorReporter } from './utils/errorHandler';
import useAppStore from './stores/appStore';
import config from './config';
import './global.css';
import './styles/variables.css';
import './styles/layout.css';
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

// ============== 初始化错误捕获（宪章 6/7：异步上报 + 批量 + 抖动） ==============
initErrorReporter({
  apiEndpoint: config.errorApiEndpoint,
  enabled: true,
  maxErrorsPerSession: 50,
  batchSize: 10,
});

// ============== 初始化主题（宪章 4.3：全局状态走 Store） ==============
useAppStore.getState().initTheme();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
