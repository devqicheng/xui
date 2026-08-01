// ============================================================
// App.jsx — 根组件（路由挂载点）
// 宪章 3.1：根组件负责全局 Provider 与路由；布局骨架见 layouts/。
// ============================================================
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes';
import WelcomeScreen from './components/common/WelcomeScreen';
import ErrorBoundary from './components/common/ErrorBoundary';
import { ModalProvider } from './stores/modalStore';

/**
 * 应用根组件
 * @returns {JSX.Element}
 */
const App = () => (
  <BrowserRouter>
    <ModalProvider>
      <ErrorBoundary level="page">
        <WelcomeScreen />
        <AppRoutes />
      </ErrorBoundary>
    </ModalProvider>
  </BrowserRouter>
);

export default App;
