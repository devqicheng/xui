// ============================================================
// pages/Design.jsx — 设计资源页（色彩 + 图标）
// 宪章 4.1：常量数据见 DesignData.js，子组件见 DesignWidgets.jsx。
// 宪章 4.3：图标分类/搜索状态统一走 iconStore（Zustand）；
// 宪章 5.1：色板数据集中管理；图标由文件系统动态扫描，无硬编码。
// ============================================================
import { useState, useEffect, useRef, useMemo } from 'react';
import PropTypes from 'prop-types';
import Icon from '../components/common/Icon';
import { IconMasonry, Toast } from './DesignWidgets';
import useIconStore from '../stores/iconStore';
import { DESIGN_SECTIONS, DESIGN_CATEGORIES, COLOR_PALETTES, BG_PALETTES, TEXT_PALETTES } from './DesignData';
import './Design.css';

/** 颜色转换：#hex → rgb() */
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `rgb(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)})`
    : hex;
}

/**
 * 色板展示区块
 * @param {object} props - 组件属性
 * @returns {JSX.Element}
 */
function PaletteGrid({ title, palettes, theme, onCopy }) {
  return (
    <div className="color-group">
      <h3>{title}</h3>
      <div className="color-grid">
        {palettes.map((color) => {
          const bgColor = theme === 'dark' ? color.dark : color.light;
          return (
            <div key={color.key} className="color-card" onClick={() => onCopy(bgColor)}>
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
  );
}

PaletteGrid.propTypes = {
  /** 分组标题 */
  title: PropTypes.string,
  /** 色板数据 */
  palettes: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string,
      key: PropTypes.string,
      dark: PropTypes.string,
      light: PropTypes.string,
      desc: PropTypes.string,
    })
  ),
  /** 当前主题（dark/light） */
  theme: PropTypes.string,
  /** 复制回调 */
  onCopy: PropTypes.func,
};

/**
 * 设计资源页
 * @returns {JSX.Element}
 */
const Design = () => {
  const sectionRefs = useRef({});
  const [activeSection, setActiveSection] = useState('colors');
  const [theme, setTheme] = useState('dark');
  const [toast, setToast] = useState({ visible: false, message: '' });

  // 图标状态统一走 iconStore（宪章 4.3）
  const categories = useIconStore((s) => s.categories);
  const activeIconTab = useIconStore((s) => s.activeCategory);
  const iconSearch = useIconStore((s) => s.search);
  const setActiveCategory = useIconStore((s) => s.setActiveCategory);
  const setSearch = useIconStore((s) => s.setSearch);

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

  // IntersectionObserver 高亮当前区块
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // 当前分类图标列表（含搜索过滤，依赖 store 的 search 状态）
  const currentIcons = useMemo(() => {
    const cat = categories.find((c) => c.id === activeIconTab);
    const base = cat ? cat.icons : [];
    if (!iconSearch) return base;
    const keyword = iconSearch.toLowerCase();
    return base.filter((name) => name.toLowerCase().includes(keyword));
  }, [categories, activeIconTab, iconSearch]);

  return (
    < >
      {/* Left Sidebar */}
      <aside className="demo-sidebar">
        <div className="demo-sidebar-inner">
          <div className="demo-sidebar-title">设计资源</div>
          {DESIGN_CATEGORIES.map((cat) => (
            <div key={cat.id} className="demo-sidebar-category">
              <div className="demo-sidebar-cat-title">
                <Icon name={cat.id === 'colors' ? 'palette' : 'grid'} size={14} />
                {cat.title}
              </div>
              {cat.sections.map((sectionId) => {
                const section = DESIGN_SECTIONS.find((s) => s.id === sectionId);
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
        <section id="colors" ref={(el) => { sectionRefs.current.colors = el; }} className="design-section">
          <div className="section-header">
            <h2>色彩</h2>
            <div className="theme-switcher">
              <button className={`theme-btn ${theme === 'dark' ? 'active' : ''}`} onClick={() => setTheme('dark')}>
                <Icon name="moon" size={14} /> 深色
              </button>
              <button className={`theme-btn ${theme === 'light' ? 'active' : ''}`} onClick={() => setTheme('light')}>
                <Icon name="sun" size={14} /> 浅色
              </button>
            </div>
          </div>
          <PaletteGrid title="语义色" palettes={COLOR_PALETTES} theme={theme} onCopy={handleCopy} />
          <PaletteGrid title="背景色" palettes={BG_PALETTES} theme={theme} onCopy={handleCopy} />
          <PaletteGrid title="文字色" palettes={TEXT_PALETTES} theme={theme} onCopy={handleCopy} />
        </section>

        <section id="icons" ref={(el) => { sectionRefs.current.icons = el; }} className="design-section">
          <div className="section-header">
            <h2>图标</h2>
            <div className="icon-search-box">
              <Icon name="search" size={16} />
              <input
                type="text"
                placeholder="搜索图标..."
                value={iconSearch}
                onChange={(e) => setSearch(e.target.value)}
              />
              {iconSearch && (
                <button className="search-clear" onClick={() => setSearch('')}>
                  <Icon name="x" size={14} />
                </button>
              )}
            </div>
          </div>

          <div className="icon-tabs">
            {categories.map((tab) => (
              <button
                key={tab.id}
                className={`icon-tab ${activeIconTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(tab.id)}
              >
                <span>{tab.name}</span>
                <span className="icon-tab-count">{tab.icons.length}</span>
              </button>
            ))}
          </div>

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
          {DESIGN_SECTIONS.map((s) => (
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

      <Toast {...toast} />
    </>
  );
};

export default Design;
