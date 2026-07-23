import { useState, useEffect, useRef } from 'react';
import Navbar from '../components/common/Navbar';
import Icon from '../components/common/Icon';
import { ICON_NAMES } from '../components/common/Icon';
import './Design.css';

// 设计页导航配置
const DESIGN_SECTIONS = [
  { id: 'colors', title: '色彩', icon: 'palette' },
  { id: 'icons', title: '图标', icon: 'grid' },
];

const DESIGN_CATEGORIES = [
  { id: 'colors', title: '色彩', sections: ['colors'] },
  { id: 'icons', title: '图标', sections: ['icons'] },
];

// 配色方案数据
const COLOR_PALETTES = [
  { name: 'Primary', key: '--accent', dark: '#22d3ee', light: '#2563eb', desc: '主色调' },
  { name: 'Secondary', key: '--accent2', dark: '#7c5cff', light: '#7c3aed', desc: '辅助色' },
  { name: 'Success', key: '--success', dark: '#34d399', light: '#059669', desc: '成功色' },
  { name: 'Warning', key: '--warning', dark: '#fbbf24', light: '#d97706', desc: '警告色' },
  { name: 'Danger', key: '--danger', dark: '#f87171', light: '#dc2626', desc: '危险色' },
  { name: 'Amber', key: '--accent3', dark: '#f59e0b', light: '#d97706', desc: '琥珀色' },
];

const BG_PALETTES = [
  { name: 'Background', key: '--bg', dark: '#070b16', light: '#f5f7fa' },
  { name: 'Surface', key: '--bg2', dark: '#0d1324', light: '#ffffff' },
  { name: 'Elevated', key: '--bg3', dark: '#111827', light: '#eef1f5' },
  { name: 'Overlay', key: '--bg4', dark: '#1a2332', light: '#e2e6ec' },
];

const TEXT_PALETTES = [
  { name: 'Text Primary', key: '--text', dark: '#e7ecf5', light: '#1a1f36' },
  { name: 'Text Secondary', key: '--text2', dark: '#b8c4d8', light: '#4a5568' },
  { name: 'Muted', key: '--muted', dark: '#8b97ad', light: '#8492a6' },
];

// 图标分类
const ICON_CATEGORIES = [
  { name: '基础', icons: ['home', 'user', 'users', 'settings', 'bell', 'mail', 'calendar', 'clock'] },
  { name: '操作', icons: ['plus', 'minus', 'edit', 'trash', 'download', 'upload', 'copy', 'save'] },
  { name: '导航', icons: ['chevronDown', 'chevronLeft', 'chevronRight', 'arrowRight', 'arrowLeft', 'arrowUp', 'arrowDown', 'menu'] },
  { name: '状态', icons: ['check', 'x', 'checkCircle', 'xCircle', 'alert', 'alertCircle', 'info', 'help'] },
  { name: '文件', icons: ['file', 'folder', 'image', 'video', 'music', 'link', 'external', 'tag'] },
  { name: '数据', icons: ['barChart', 'pieChart', 'trendingUp', 'trendingDown', 'activity', 'database', 'server', 'cloud'] },
  { name: '媒体', icons: ['search', 'eye', 'eyeOff', 'lock', 'unlock', 'filter', 'grid', 'list'] },
  { name: '品牌', icons: ['star', 'heart', 'zap', 'shield', 'package', 'box', 'layers', 'code'] },
  { name: '其他', icons: ['dollar', 'creditCard', 'share', 'bookmark', 'send', 'sun', 'moon', 'refresh'] },
];

// 颜色转换
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? `rgb(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)})` : hex;
}

// Toast 提示
function Toast({ message, visible }) {
  return (
    <div className={`toast ${visible ? 'toast--visible' : ''}`}>
      <Icon name="check" size={16} />
      {message}
    </div>
  );
}

export default function Design() {
  const sectionRefs = useRef({});
  const [activeSection, setActiveSection] = useState('colors');
  const [theme, setTheme] = useState('dark');
  const [iconSearch, setIconSearch] = useState('');
  const [toast, setToast] = useState({ visible: false, message: '' });

  const showToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: '' }), 2000);
  };

  const handleCopy = (value) => {
    navigator.clipboard.writeText(value);
    showToast(`已复制: ${value}`);
  };

  const handleSectionClick = (id) => {
    setActiveSection(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // IntersectionObserver for section highlighting
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    Object.values(sectionRefs.current).forEach(el => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const filteredCategories = ICON_CATEGORIES.map(cat => ({
    ...cat,
    icons: cat.icons.filter(name =>
      name.toLowerCase().includes(iconSearch.toLowerCase())
    )
  })).filter(cat => cat.icons.length > 0);

  return (
    <div className="demo-page">
      <Navbar />

      <div className="demo-main">
        {/* Left Sidebar */}
        <aside className="demo-sidebar">
          <div className="demo-sidebar-inner">
            <div className="demo-sidebar-title">设计资源</div>
            {DESIGN_CATEGORIES.map(cat => (
              <div key={cat.id} className="demo-sidebar-category">
                <div className="demo-sidebar-cat-title">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {cat.id === 'colors' && <><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z"/></>}
                    {cat.id === 'icons' && <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>}
                  </svg>
                  {cat.title}
                </div>
                {cat.sections.map(sectionId => {
                  const section = DESIGN_SECTIONS.find(s => s.id === sectionId);
                  if (!section) return null;
                  return (
                    <button
                      key={section.id}
                      className={`demo-sidebar-link ${activeSection === section.id ? 'active' : ''}`}
                      onClick={() => handleSectionClick(section.id)}
                    >
                      {section.title}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="design-content">
          {/* 色彩 */}
          <section
            id="colors"
            ref={el => { sectionRefs.current['colors'] = el; }}
            className="design-section"
          >
            <div className="section-header">
              <h2>色彩</h2>
              <div className="theme-switcher">
                <button
                  className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
                  onClick={() => setTheme('dark')}
                >
                  <Icon name="moon" size={14} /> 深色
                </button>
                <button
                  className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
                  onClick={() => setTheme('light')}
                >
                  <Icon name="sun" size={14} /> 浅色
                </button>
              </div>
            </div>

            <div className="color-group">
              <h3>语义色</h3>
              <div className="color-grid">
                {COLOR_PALETTES.map(color => {
                  const bgColor = theme === 'dark' ? color.dark : color.light;
                  return (
                    <div key={color.key} className="color-card" onClick={() => handleCopy(bgColor)}>
                      <div className="color-preview" style={{ backgroundColor: bgColor }}>
                        <span className="color-hint">点击复制</span>
                      </div>
                      <div className="color-content">
                        <div className="color-header">
                          <span className="color-name">{color.name}</span>
                          <span className="color-desc">{color.desc}</span>
                        </div>
                        <div className="color-values">
                          <code className="color-hex">{bgColor}</code>
                          <code className="color-rgb">{hexToRgb(bgColor)}</code>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="color-group">
              <h3>背景色</h3>
              <div className="color-grid">
                {BG_PALETTES.map(color => {
                  const bgColor = theme === 'dark' ? color.dark : color.light;
                  return (
                    <div key={color.key} className="color-card" onClick={() => handleCopy(bgColor)}>
                      <div className="color-preview" style={{ backgroundColor: bgColor }}>
                        <span className="color-hint">点击复制</span>
                      </div>
                      <div className="color-content">
                        <span className="color-name">{color.name}</span>
                        <div className="color-values">
                          <code className="color-hex">{bgColor}</code>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="color-group">
              <h3>文字色</h3>
              <div className="color-grid">
                {TEXT_PALETTES.map(color => {
                  const bgColor = theme === 'dark' ? color.dark : color.light;
                  return (
                    <div key={color.key} className="color-card" onClick={() => handleCopy(bgColor)}>
                      <div className="color-preview" style={{ backgroundColor: bgColor }}>
                        <span className="color-hint">点击复制</span>
                      </div>
                      <div className="color-content">
                        <span className="color-name">{color.name}</span>
                        <div className="color-values">
                          <code className="color-hex">{bgColor}</code>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 图标 */}
          <section
            id="icons"
            ref={el => { sectionRefs.current['icons'] = el; }}
            className="design-section"
          >
            <div className="section-header">
              <h2>图标</h2>
              <div className="icon-search-box">
                <Icon name="search" size={16} />
                <input
                  type="text"
                  placeholder="搜索图标..."
                  value={iconSearch}
                  onChange={e => setIconSearch(e.target.value)}
                />
                {iconSearch && (
                  <button className="search-clear" onClick={() => setIconSearch('')}>
                    <Icon name="x" size={14} />
                  </button>
                )}
              </div>
            </div>

            {filteredCategories.map(cat => (
              <div key={cat.name} className="icon-category">
                <h3>{cat.name}</h3>
                <div className="icon-grid">
                  {cat.icons.map(name => (
                    <button
                      key={name}
                      className="icon-card"
                      onClick={() => handleCopy(`<Icon name="${name}" />`)}
                      title={`<Icon name="${name}" />`}
                    >
                      <div className="icon-preview">
                        <Icon name={name} size={24} />
                      </div>
                      <span className="icon-name">{name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {filteredCategories.length === 0 && (
              <div className="icon-empty">
                <Icon name="search" size={40} />
                <p>没有找到匹配的图标</p>
              </div>
            )}
          </section>
        </main>

        {/* Right TOC */}
        <aside className="demo-toc">
          <div className="demo-toc-inner">
            <div className="demo-toc-title">当前导航</div>
            {DESIGN_SECTIONS.map(s => (
              <button
                key={s.id}
                className={`demo-toc-link ${activeSection === s.id ? 'active' : ''}`}
                onClick={() => handleSectionClick(s.id)}
              >
                <div className="demo-toc-link-title">{s.title}</div>
              </button>
            ))}
          </div>
        </aside>
      </div>

      <Toast {...toast} />
    </div>
  );
}
