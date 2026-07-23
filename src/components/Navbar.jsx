import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ sections, onSectionClick }) {
  const [search, setSearch] = useState('');
  const [isDark, setIsDark] = useState(() => {
    try {
      const raw = localStorage.getItem('wmsui-theme');
      if (raw) return raw === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch { return false; }
  });
  const location = useLocation();

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    try { localStorage.setItem('wmsui-theme', next ? 'dark' : 'light'); } catch {}
    const html = document.documentElement;
    html.classList.remove('theme-light', 'theme-dark');
    if (next) html.classList.add('theme-dark');
    else html.classList.add('theme-light');
  };

  const filtered = sections?.filter(s =>
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    s.keywords?.some(k => k.toLowerCase().includes(search.toLowerCase()))
  ) || [];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Brand */}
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
              <text x="16" y="23" fontFamily="system-ui,-apple-system,sans-serif" fontSize="18" fontWeight="700" fill="url(#g)" textAnchor="middle">X</text>
            </svg>
          </div>
          <div>
            <div className="navbar-title">X UI</div>
            <div className="navbar-sub">组件库</div>
          </div>
        </Link>

        {/* Search - only show on components page */}
        {location.pathname === '/' && (
          <div className="navbar-search">
            <svg className="navbar-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              className="navbar-search-input"
              placeholder="搜索组件…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        )}

        {/* Nav links */}
        <div className="navbar-links">
          <Link
            className={`navbar-link ${isActive('/') ? 'active' : ''}`}
            to="/"
            onClick={() => onSectionClick && sections?.[0]?.id && onSectionClick(sections[0].id)}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            组件
          </Link>
          <Link
            className={`navbar-link ${isActive('/design') ? 'active' : ''}`}
            to="#"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="13.5" cy="6.5" r=".5" />
              <circle cx="17.5" cy="10.5" r=".5" />
              <circle cx="8.5" cy="7.5" r=".5" />
              <circle cx="6.5" cy="12.5" r=".5" />
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z" />
            </svg>
            设计
          </Link>
        </div>

        {/* Theme toggle */}
        <button className="navbar-theme" onClick={toggleTheme} title="切换主题">
          {isDark ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          )}
        </button>
      </div>
    </nav>
  );
}
