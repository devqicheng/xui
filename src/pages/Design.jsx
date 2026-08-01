import { useState, useEffect, useRef, useMemo } from 'react';
import Navbar from '../components/common/Navbar';
import Icon from '../components/common/Icon';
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

// 图标分类 - Tab 结构
const ICON_CATEGORIES = [
  { id: 'basic', name: '基础', icon: 'home' },
  { id: 'action', name: '操作', icon: 'zap' },
  { id: 'navigation', name: '导航', icon: 'arrowRight' },
  { id: 'status', name: '状态', icon: 'check' },
  { id: 'file', name: '文件', icon: 'file' },
  { id: 'chart', name: '数据', icon: 'barChart' },
  { id: 'media', name: '媒体', icon: 'eye' },
  { id: 'brand', name: '品牌', icon: 'star' },
  { id: 'other', name: '其他', icon: 'dollar' },
];

// 各分类图标
const ICON_MAP = {
  basic: ['home', 'user', 'users', 'settings', 'bell', 'mail', 'calendar', 'clock'],
  action: ['plus', 'minus', 'edit', 'trash', 'download', 'upload', 'copy', 'save', 'external', 'refresh', 'share'],
  navigation: ['chevronDown', 'chevronLeft', 'chevronRight', 'chevronUp', 'arrowRight', 'arrowLeft', 'arrowUp', 'arrowDown', 'menu', 'external'],
  status: ['check', 'alert', 'checkCircle', 'xCircle', 'info', 'help', 'warning'],
  file: ['file', 'folder', 'image', 'video', 'music', 'link', 'tag', 'bookmark'],
  chart: ['barChart', 'pieChart', 'trendingUp', 'trendingDown', 'activity', 'database', 'server', 'cloud'],
  media: ['search', 'eye', 'eyeOff', 'lock', 'unlock', 'filter', 'grid', 'list', 'volume', 'message'],
  brand: ['star', 'heart', 'zap', 'shield', 'package', 'box', 'layers', 'code', 'palette', 'timer'],
  other: ['dollar', 'creditCard', 'send', 'sun', 'moon'],
};

// 单个图标卡片组件（懒加载）
function IconCard({ name, onCopy, visible }) {
  const cardRef = useRef(null);

  if (!visible) {
    return <div ref={cardRef} className="icon-card-skeleton" />;
  }

  return (
    <button
      ref={cardRef}
      className="icon-card"
      onClick={() => onCopy(`<Icon name="${name}" />`)}
      title={`<Icon name="${name}" />`}
    >
      <div className="icon-preview">
        <Icon name={name} size={24} />
      </div>
      <span className="icon-name">{name}</span>
    </button>
  );
}

// 图标瀑布流组件
function IconMasonry({ icons, onCopy }) {
  const [visibleCount, setVisibleCount] = useState(20);
  const [visibleIcons, setVisibleIcons] = useState(new Set());
  const loadMoreRef = useRef(null);
  const loadedRef = useRef(new Set());

  // IntersectionObserver 监听加载更多触发器
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount(prev => Math.min(prev + 20, icons.length));
        }
      },
      { rootMargin: '200px' }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [icons.length]);

  // 瀑布流懒加载 - 每个图标进入视口才显示
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const name = entry.target.dataset.icon;
            loadedRef.current.add(name);
            setVisibleIcons(prev => new Set([...prev, name]));
          }
        });
      },
      { rootMargin: '100px', threshold: 0.1 }
    );

    const cards = document.querySelectorAll('.icon-card[data-icon]');
    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, [icons, visibleCount]);

  const displayIcons = useMemo(() => icons.slice(0, visibleCount), [icons, visibleCount]);

  return (
    <>
      <div className="icon-masonry">
        {displayIcons.map(name => (
          <IconCard
            key={name}
            name={name}
            onCopy={onCopy}
            visible={loadedRef.current.has(name)}
          />
        ))}
      </div>
      {visibleCount < icons.length && (
        <div ref={loadMoreRef} className="icon-load-more">
          <span>加载更多...</span>
        </div>
      )}
    </>
  );
}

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
  const [activeIconTab, setActiveIconTab] = useState('basic');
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

  // 获取当前 Tab 的图标列表
  const currentIcons = useMemo(() => {
    let icons = ICON_MAP[activeIconTab] || [];
    if (iconSearch) {
      icons = icons.filter(name =>
        name.toLowerCase().includes(iconSearch.toLowerCase())
      );
    }
    return icons;
  }, [activeIconTab, iconSearch]);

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
                  <Icon name={cat.id === 'colors' ? 'palette' : 'grid'} size={14} />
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

            {/* Tab 切换 */}
            <div className="icon-tabs">
              {ICON_CATEGORIES.map(tab => (
                <button
                  key={tab.id}
                  className={`icon-tab ${activeIconTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveIconTab(tab.id)}
                >
                  <Icon name={tab.icon} size={16} />
                  <span>{tab.name}</span>
                  <span className="icon-tab-count">{ICON_MAP[tab.id]?.length || 0}</span>
                </button>
              ))}
            </div>

            {/* Tab 内容 */}
            <div className="icon-tab-content">
              {currentIcons.length > 0 ? (
                <IconMasonry icons={currentIcons} onCopy={handleCopy} />
              ) : (
                <div className="icon-empty">
                  <Icon name="search" size={40} />
                  <p>没有找到匹配的图标</p>
                </div>
              )}
            </div>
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
