import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import WelcomeScreen from './components/WelcomeScreen';
import './theme.css';
import './styles/button.css';
import './styles/input.css';
import './styles/card.css';
import './styles/badge.css';
import './styles/toggle.css';
import './styles/progress.css';
import './styles/segment.css';
import './components/Loading.css';
import './components/Skeleton.css';
import './components/ComponentShowcase.css';
import './components/Navbar.css';
import './components/Breadcrumb.css';
import './components/Avatar.css';
import './components/Table.css';
import './components/Divider.css';
import './components/Tooltip.css';

// 初始化主题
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

// 检查是否首次访问
const HAS_SEEN_WELCOME = 'wmsui-welcomed';

function Main() {
  const [showWelcome, setShowWelcome] = React.useState(
    !localStorage.getItem(HAS_SEEN_WELCOME)
  );

  const handleWelcomeDone = () => {
    localStorage.setItem(HAS_SEEN_WELCOME, 'true');
    setShowWelcome(false);
  };

  if (showWelcome) {
    return <WelcomeScreen onDone={handleWelcomeDone} />;
  }

  return <App />;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Main />
    </BrowserRouter>
  </React.StrictMode>
);
