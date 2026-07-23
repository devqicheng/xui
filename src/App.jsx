import { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';

// Component categories and sections
const CATEGORIES = [
  {
    id: 'general',
    title: '通用',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
      </svg>
    ),
    sections: ['button', 'icon'],
  },
  {
    id: 'layout',
    title: '布局',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7"/>
        <rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/>
      </svg>
    ),
    sections: ['card', 'divider'],
  },
  {
    id: 'navigation',
    title: '导航',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="3 11 22 2 13 21 11 13 3 11"/>
      </svg>
    ),
    sections: ['breadcrumb', 'segment'],
  },
  {
    id: 'data-entry',
    title: '数据录入',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="17" y1="10" x2="3" y2="10"/>
        <line x1="21" y1="6" x2="3" y2="6"/>
        <line x1="21" y1="14" x2="3" y2="14"/>
        <line x1="17" y1="18" x2="3" y2="18"/>
      </svg>
    ),
    sections: ['input', 'toggle'],
  },
  {
    id: 'data-display',
    title: '数据展示',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
    sections: ['badge', 'avatar', 'table'],
  },
  {
    id: 'feedback',
    title: '反馈',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    ),
    sections: ['progress', 'loading', 'skeleton', 'tooltip'],
  },
  {
    id: 'other',
    title: '其他',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="1"/>
        <circle cx="19" cy="12" r="1"/>
        <circle cx="5" cy="12" r="1"/>
      </svg>
    ),
    sections: [],
  },
];

// All sections flat list
const SECTIONS = [
  // 通用
  { id: 'button', title: 'Button 按钮', category: 'general', keywords: ['btn', '按钮', 'primary', 'secondary', 'ghost'] },
  { id: 'icon', title: 'Icon 图标', category: 'general', keywords: ['icon', '图标', 'lucide', 'svg'] },
  // 布局
  { id: 'card', title: 'Card 卡片', category: 'layout', keywords: ['card', '卡片', 'panel'] },
  { id: 'divider', title: 'Divider 分隔线', category: 'layout', keywords: ['divider', '分隔线', '分割'] },
  // 导航
  { id: 'breadcrumb', title: 'Breadcrumb 面包屑', category: 'navigation', keywords: ['breadcrumb', '面包屑', '导航'] },
  { id: 'segment', title: 'Segment 分段器', category: 'navigation', keywords: ['segment', 'tab', '分段'] },
  // 数据录入
  { id: 'input', title: 'Input 输入框', category: 'data-entry', keywords: ['input', '输入框', 'text', 'search'] },
  { id: 'toggle', title: 'Toggle 开关', category: 'data-entry', keywords: ['toggle', 'switch', '开关'] },
  // 数据展示
  { id: 'badge', title: 'Badge 徽标', category: 'data-display', keywords: ['badge', 'tag', '徽标', '标签'] },
  { id: 'avatar', title: 'Avatar 头像', category: 'data-display', keywords: ['avatar', '头像', '用户'] },
  { id: 'table', title: 'Table 表格', category: 'data-display', keywords: ['table', '表格', '列表'] },
  // 反馈
  { id: 'progress', title: 'Progress 进度条', category: 'feedback', keywords: ['progress', '进度', 'loading'] },
  { id: 'loading', title: 'Loading 加载', category: 'feedback', keywords: ['loading', '加载', 'spinner', 'ring'] },
  { id: 'skeleton', title: 'Skeleton 骨架屏', category: 'feedback', keywords: ['skeleton', '骨架屏', '占位', 'placeholder'] },
  { id: 'tooltip', title: 'Tooltip 提示', category: 'feedback', keywords: ['tooltip', '提示', 'hover'] },
];

// Lazy-loaded section component map
// 注意: button 使用 ButtonDocSection 支持 Demo/Docs 切换
const SECTION_COMPONENTS = {
  button: lazy(() => import('./sections/ButtonDocSection')),
  icon: lazy(() => import('./sections/IconSection')),
  card: lazy(() => import('./sections/CardSection')),
  divider: lazy(() => import('./sections/DividerSection')),
  breadcrumb: lazy(() => import('./sections/BreadcrumbSection')),
  segment: lazy(() => import('./sections/SegmentSection')),
  input: lazy(() => import('./sections/InputSection')),
  toggle: lazy(() => import('./sections/ToggleSection')),
  badge: lazy(() => import('./sections/BadgeSection')),
  avatar: lazy(() => import('./sections/AvatarSection')),
  table: lazy(() => import('./sections/TableSection')),
  progress: lazy(() => import('./sections/ProgressSection')),
  loading: lazy(() => import('./sections/LoadingSection')),
  skeleton: lazy(() => import('./sections/SkeletonSection')),
  tooltip: lazy(() => import('./sections/TooltipSection')),
};

// Track which sections have been loaded
function useLazySections() {
  const [loaded, setLoaded] = useState(new Set());
  const [visible, setVisible] = useState(new Set());
  const observerRef = useRef(null);

  // Track which sections should auto-load (first 3: Button, Icon, Input)
  useEffect(() => {
    const initial = new Set(['button', 'icon', 'input']);
    setVisible(initial);
    setLoaded(initial);
  }, []);

  const observe = useCallback((el, id) => {
    if (!observerRef.current || loaded.has(id)) return;
    observerRef.current.observe(el);
  }, [loaded]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.section;
            if (!loaded.has(id)) {
              setLoaded(prev => new Set([...prev, id]));
              setVisible(prev => new Set([...prev, id]));
            }
          }
        });
      },
      { rootMargin: '200px' }
    );
    return () => observerRef.current?.disconnect();
  }, [loaded]);

  return { loaded, visible, observe };
}

// Loading skeleton for sections
function SectionSkeleton({ title }) {
  return (
    <div className="demo-section">
      <div className="demo-section-title">{title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 16 }}>
        {/* 按钮行骨架 */}
        <div className="section-skeleton-card">
          <div className="skeleton-line skeleton-line--short" />
          <div className="section-skeleton-btns">
            <div className="skeleton-btn" />
            <div className="skeleton-btn" />
            <div className="skeleton-btn skeleton-btn--accent" />
            <div className="skeleton-btn" />
          </div>
        </div>
        {/* 卡片网格骨架 */}
        <div className="section-skeleton-card">
          <div className="skeleton-line skeleton-line--short" />
          <div className="section-skeleton-grid">
            <div className="skeleton-card-preset">
              <div className="skeleton skeleton-card-img" />
              <div className="skeleton-card-body">
                <div className="skeleton skeleton-txt" style={{ width: '70%', height: 16 }} />
                <div className="skeleton skeleton-txt" style={{ width: '100%' }} />
                <div className="skeleton skeleton-txt" style={{ width: '60%' }} />
              </div>
            </div>
            <div className="skeleton-card-preset">
              <div className="skeleton skeleton-card-img" />
              <div className="skeleton-card-body">
                <div className="skeleton skeleton-txt" style={{ width: '70%', height: 16 }} />
                <div className="skeleton skeleton-txt" style={{ width: '100%' }} />
                <div className="skeleton skeleton-txt" style={{ width: '60%' }} />
              </div>
            </div>
            <div className="skeleton-card-preset">
              <div className="skeleton skeleton-card-img" />
              <div className="skeleton-card-body">
                <div className="skeleton skeleton-txt" style={{ width: '70%', height: 16 }} />
                <div className="skeleton skeleton-txt" style={{ width: '100%' }} />
                <div className="skeleton skeleton-txt" style={{ width: '60%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .section-skeleton-card {
          background: var(--card);
          border: 1px solid var(--card-border);
          border-radius: var(--radius-lg);
          padding: 20px 24px;
        }
        .section-skeleton-btns {
          display: flex;
          gap: 10px;
          margin-top: 14px;
          flex-wrap: wrap;
        }
        .skeleton-btn {
          height: 36px;
          width: 90px;
          border-radius: var(--radius-md);
          background: var(--skeleton-shimmer, linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.06) 100%));
          background-size: 200% 100%;
          animation: skeleton-shimmer 1.6s ease-in-out infinite;
        }
        .skeleton-btn--accent {
          background: linear-gradient(90deg, rgba(34,211,238,0.08) 0%, rgba(34,211,238,0.15) 50%, rgba(34,211,238,0.08) 100%);
          background-size: 200% 100%;
        }
        .section-skeleton-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-top: 14px;
        }
        .skeleton-card-preset {
          background: var(--card-hover);
          border-radius: var(--radius-md);
          overflow: hidden;
        }
        .skeleton-card-img {
          height: 100px;
          width: 100%;
          border-radius: 0;
        }
        .skeleton-card-body {
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .skeleton-txt {
          height: 12px;
          border-radius: 6px;
        }
        @keyframes skeleton-shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  const sectionRefs = useRef({});
  const [activeSection, setActiveSection] = useState('button');
  const { loaded, visible, observe } = useLazySections();
  const navigate = useNavigate();

  // IntersectionObserver for TOC highlighting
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
  }, [visible]);

  const handleSectionClick = (id) => {
    // 导航到首页（如果不在首页）
    if (window.location.pathname !== '/') {
      navigate('/');
    }
    // 延迟滚动确保页面已切换
    setTimeout(() => {
      sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <Routes>
      {/* 组件页 */}
      <Route path="/ui" element={
        <div className="demo-page">
          <Navbar sections={SECTIONS} onSectionClick={handleSectionClick} />

      <div className="demo-main">
        {/* Left sidebar — section nav by category */}
        <aside className="demo-sidebar">
          <div className="demo-sidebar-inner">
            <div className="demo-sidebar-title">组件</div>
            {CATEGORIES.map(cat => (
              <div key={cat.id} className="demo-sidebar-category">
                <div className="demo-sidebar-cat-title">
                  {cat.icon}
                  {cat.title}
                </div>
                {cat.sections.map(sectionId => {
                  const section = SECTIONS.find(s => s.id === sectionId);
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

        {/* Center — main content */}
        <main className="demo-content">
          {SECTIONS.map(s => {
            const isLoaded = loaded.has(s.id);
            const isVisible = visible.has(s.id);
            return (
              <section
                key={s.id}
                id={s.id}
                data-section={s.id}
                ref={el => { sectionRefs.current[s.id] = el; if (el) observe(el, s.id); }}
                className="demo-section"
                style={{ scrollMarginTop: 80 }}
              >
                {isLoaded ? (
                  <Suspense fallback={<SectionSkeleton title={s.title} />}>
                    {isVisible && <Content sectionId={s.id} title={s.title} desc={getDesc(s.id)} />}
                  </Suspense>
                ) : (
                  <SectionSkeleton title={s.title} />
                )}
              </section>
            );
          })}
        </main>

        {/* Right sidebar — active + nearby sections */}
        <aside className="demo-toc">
          <div className="demo-toc-inner">
            <div className="demo-toc-title">当前导航</div>
            {(() => {
              const idx = SECTIONS.findIndex(s => s.id === activeSection);
              const start = Math.max(0, idx - 2);
              const end = Math.min(SECTIONS.length, idx + 3);
              const nearby = SECTIONS.slice(start, end);
              return nearby.map((s, i) => (
                <button
                  key={s.id}
                  className={`demo-toc-link ${activeSection === s.id ? 'active' : ''}`}
                  onClick={() => handleSectionClick(s.id)}
                >
                  <div className="demo-toc-link-title">{s.title}</div>
                  {activeSection === s.id && (
                    <div className="demo-toc-link-desc">{getDesc(s.id)}</div>
                  )}
                </button>
              ));
            })()}
          </div>
        </aside>
      </div>

      <style>{`
        .demo-sidebar {
          width: 200px; flex-shrink: 0;
          position: sticky; top: 76px; height: calc(100vh - 76px);
          /* 外层容器 - 控制圆角裁剪 */
          overflow: hidden;
          padding: 0;
        }
        .demo-sidebar-inner { 
          height: 100%;
          overflow-y: auto;
          overflow-x: hidden;
          padding: 20px 0;
          background: var(--bg2);
          border-radius: var(--radius-lg);
          box-shadow: var(--card-shadow);
          border: 1px solid var(--card-border);
          /* 确保滚动条被圆角裁剪 */
          mask-image: none;
        }
        /* 滚动条样式优化 - 让它不超出圆角 */
        .demo-sidebar-inner::-webkit-scrollbar {
          width: 4px;
        }
        .demo-sidebar-inner::-webkit-scrollbar-track {
          background: transparent;
        }
        .demo-sidebar-inner::-webkit-scrollbar-thumb {
          background: rgba(128, 128, 128, 0.2);
          border-radius: 2px;
        }
        .theme-light .demo-sidebar-inner::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.15);
        }
        .demo-sidebar-inner::-webkit-scrollbar-thumb:hover {
          background: rgba(128, 128, 128, 0.3);
        }
        .theme-light .demo-sidebar-inner::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.25);
        }
        .demo-sidebar-title {
          font-size: 10px; font-weight: 600; color: var(--muted);
          text-transform: uppercase; letter-spacing: 0.8px;
          padding: 12px 16px 8px;
        }
        .demo-sidebar-category {
          margin-bottom: 4px;
        }
        .demo-sidebar-cat-title {
          display: flex; align-items: center; gap: 6px;
          padding: 8px 16px;
          font-size: 11px; font-weight: 600; color: var(--text2);
          text-transform: uppercase; letter-spacing: 0.5px;
        }
        .demo-sidebar-cat-title svg {
          opacity: 0.5;
        }
        .demo-sidebar-link {
          display: block; width: 100%; text-align: left;
          padding: 8px 16px 8px 28px; font-size: 13px; color: var(--muted);
          background: transparent; border: none; cursor: pointer;
          border-radius: 0; transition: all 0.15s;
          border-left: 2px solid transparent;
        }
        .demo-sidebar-link:hover { 
          color: var(--text); 
          background: var(--card-hover);
        }
        .demo-sidebar-link.active {
          color: var(--accent); 
          background: var(--accent-light);
          border-left-color: var(--accent);
          font-weight: 500;
        }
        .demo-toc {
          width: 160px; flex-shrink: 0;
          position: sticky; top: 76px; height: calc(100vh - 76px);
          overflow: hidden;
        }
        .demo-toc-inner {
          height: 100%;
          overflow-y: auto;
          padding-left: 8px;
        }
        .demo-toc-title {
          font-size: 10px; font-weight: 600; color: var(--muted);
          text-transform: uppercase; letter-spacing: 0.8px;
          padding: 20px 0 8px;
        }
        .demo-toc-link {
          display: block; width: 100%; text-align: left;
          padding: 6px 0 6px 2px; font-size: 12px; color: var(--muted);
          background: transparent; border: none; cursor: pointer;
          transition: color 0.15s; border-left: 2px solid transparent; padding-left: 10px;
        }
        .demo-toc-link:hover { color: var(--text); }
        .demo-toc-link.active { color: var(--accent2); border-left-color: var(--accent2); font-weight: 500; }
        .demo-toc-link-title { line-height: 1.4; }
        .demo-toc-link-desc {
          margin-top: 4px;
          font-size: 11px;
          color: var(--muted);
          line-height: 1.5;
          opacity: 0.8;
        }
        .section-skeleton { display: flex; flex-direction: column; gap: 10px; padding: 20px 0; }
        .skeleton-line {
          height: 14px; border-radius: 7px;
          background: linear-gradient(90deg, var(--bg3) 25%, var(--bg4) 50%, var(--bg3) 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }
        .skeleton-line--short { width: 30%; }
        .skeleton-line--medium { width: 60%; }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
      `}</style>
      </div>
      } />
    </Routes>
  );
}

// Dynamic section loader
function Content({ sectionId, title, desc }) {
  const Component = SECTION_COMPONENTS[sectionId];
  return <Component title={title} desc={desc} />;
}

function getDesc(id) {
  const descs = {
    button: '提供 5 种变体、4 种尺寸、3 种边框规格的按钮组件，支持图标、禁用、加载等状态。',
    icon: '基于 Lucide Icons 风格的 SVG 图标集，60+ 图标，支持主题色继承和任意尺寸定制。',
    card: '提供 4 种变体、5 种圆角、3 种内边距，hover 可交互效果，适用于各类容器场景。',
    divider: '对内容进行视觉分隔，支持水平和垂直方向，可带文字标注。',
    breadcrumb: '显示当前页面在网站层级结构中的位置，支持导航和路径指引。',
    segment: '提供默认/填充/描边三种样式变体，3 种尺寸，圆角与胶囊规格，切换动画丝滑。',
    input: '支持默认/填充两种样式，聚焦/错误/禁用/只读等状态，可搭配前缀后缀图标。',
    toggle: '3 种尺寸、大小圆角，支持开/关/禁用三态，滑动动画流畅，适配深浅主题。',
    badge: '6 种语义色、4 种尺寸、4 种圆角规格，支持点状指示器，适用于标签与状态标记。',
    avatar: '用于展示用户头像或组织图标，支持多种尺寸和状态指示。',
    table: '用于展示结构化数据，支持排序、筛选、分页等交互。',
    progress: '支持条形/环形两种形态，5 种语义色变体，条纹动画、进度标签等扩展用法。',
    loading: '支持环形/圆点两种动画，多种尺寸规格，支持全屏、容器遮罩、内联等使用场景。',
    skeleton: '内容加载占位符，提供文本/圆形/矩形/按钮等基础变体，及卡片/头像/表格等预设组合。',
    tooltip: '鼠标悬停时显示的简短提示信息，用于补充说明。',
  };
  return descs[id] || '';
}
