import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon';
import './Navbar.css';

const Navbar = () => {
  const [isDark, setIsDark] = useState(() => {
    try {
      const raw = localStorage.getItem('wmsui-theme');
      if (raw) return raw === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });
  const location = useLocation();

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    try {
      localStorage.setItem('wmsui-theme', next ? 'dark' : 'light');
    } catch {}
    const html = document.documentElement;
    html.classList.remove('theme-light', 'theme-dark');
    if (next) html.classList.add('theme-dark');
    else html.classList.add('theme-light');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Group 1 - 左对齐：品牌标识 */}
        <div className="navbar-group navbar-group--left">
          <Link className="navbar-brand" to="/" style={{ textDecoration: 'none' }}>
            <div className="navbar-logo">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
                <defs>
                  <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#7c5cff" />
                  </linearGradient>
                </defs>
                <rect width="32" height="32" rx="6" fill="#070b16" />
                <text
                  x="16"
                  y="23"
                  fontFamily="system-ui,-apple-system,sans-serif"
                  fontSize="18"
                  fontWeight="700"
                  fill="url(#g)"
                  textAnchor="middle"
                >
                  X
                </text>
              </svg>
            </div>
            <div>
              <div className="navbar-title">XUI</div>
              <div className="navbar-sub">组件库</div>
            </div>
          </Link>
        </div>

        {/* Group 2 - 中间：留空或放搜索等 */}
        <div className="navbar-group navbar-group--center" />

        {/* Group 3 - 右对齐：导航链接 + 主题切换 */}
        <div className="navbar-group navbar-group--right">
          <div className="navbar-links">
            <Link className={`navbar-link ${isActive('/') ? 'active' : ''}`} to="/">
              <Icon name="home" size={12} />
              首页
            </Link>
            <Link className={`navbar-link ${isActive('/coms') ? 'active' : ''}`} to="/coms">
              <Icon name="grid" size={12} />
              组件
            </Link>
            <Link className={`navbar-link ${isActive('/design') ? 'active' : ''}`} to="/design">
              <Icon name="palette" size={12} />
              设计
            </Link>
          </div>

          <button className="navbar-theme" onClick={toggleTheme} title="切换主题">
            {isDark ? <Icon name="moon" size={16} /> : <Icon name="sun" size={16} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
