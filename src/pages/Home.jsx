import { Link } from 'react-router-dom';
import { CATEGORIES, SECTIONS, SECTION_DESCS } from '../config/sections.jsx';
import './home.css';

// Category icons
const CAT_ICONS = {
  general: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="3"/>
      <path d="M9 9h6M9 12h6M9 15h4"/>
    </svg>
  ),
  layout: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/>
      <rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>
    </svg>
  ),
  navigation: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polygon points="3 11 22 2 13 21 11 13 3 11"/>
    </svg>
  ),
  'data-entry': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
    </svg>
  ),
  'data-display': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  ),
  feedback: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  ),
};

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero */}
      <div className="home-hero">
        <div className="home-hero-badge">v1.0.0 · 开源免费</div>
        <h1 className="home-hero-title">X UI</h1>
        <p className="home-hero-sub">
          现代化 Flutter Web 组件库，精美、易用、高性能。<br />
          基于 Flutter 3.x + Material Design 3，为生产力工具打造。
        </p>
        <div className="home-hero-actions">
          <Link to="/coms" className="home-btn-primary">
            快速开始
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
          <a href="https://github.com/devqicheng/xui" target="_blank" rel="noopener" className="home-btn-secondary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            GitHub
          </a>
        </div>
      </div>

      {/* Feature highlights */}
      <div className="home-features">
        {[
          { icon: '🎨', title: '精心设计', desc: '遵循 Material Design 3，兼顾美观与可用性' },
          { icon: '⚡', title: '按需加载', desc: '基于 Flutter deferred components，按需懒加载' },
          { icon: '🌙', title: '双主题支持', desc: '亮色 / 暗色主题无缝切换，记忆用户偏好' },
          { icon: '♿', title: '无障碍优先', desc: 'WCAG 2.1 AA 级支持，键盘导航 + 屏幕阅读器' },
          { icon: '📱', title: '响应式', desc: 'Mobile · Tablet · Desktop 全适配' },
          { icon: '🧩', title: '开箱即用', desc: '组件粒度适中，API 设计直观，文档完善' },
        ].map(f => (
          <div key={f.title} className="home-feature-card">
            <div className="home-feature-icon">{f.icon}</div>
            <div className="home-feature-title">{f.title}</div>
            <div className="home-feature-desc">{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Component categories */}
      <div className="home-section">
        <div className="home-section-title">
          <span>组件总览</span>
          <Link to="/coms" className="home-section-more">查看全部 →</Link>
        </div>
        <div className="home-categories">
          {CATEGORIES.filter(c => c.sections.length > 0).map(cat => (
            <div key={cat.id} className="home-category">
              <div className="home-cat-header">
                <span className="home-cat-icon">{CAT_ICONS[cat.id]}</span>
                <span className="home-cat-title">{cat.title}</span>
                <span className="home-cat-count">{cat.sections.length} 个</span>
              </div>
              <div className="home-cat-sections">
                {cat.sections.map(sid => {
                  const section = SECTIONS.find(s => s.id === sid);
                  if (!section) return null;
                  return (
                    <Link
                      key={sid}
                      to={`/coms#${sid}`}
                      className="home-cat-chip"
                    >
                      {section.title}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
