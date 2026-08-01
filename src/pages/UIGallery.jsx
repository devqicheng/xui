import { useState, useEffect, useRef, Suspense } from 'react';
import PropTypes from 'prop-types';
import SectionSkeleton from '../components/feedback/SectionSkeleton';
import { CATEGORIES, SECTIONS, getDesc } from '../config/sections.jsx';
import { useLazySections, SECTION_COMPONENTS } from '../hooks/useLazySections';

// ============== Sub-components ==============

// Dynamic section loader
function Content({ sectionId, title }) {
  const Component = SECTION_COMPONENTS[sectionId];
  if (!Component) {
    return (
      <div className="section-error">
        <span>⚠️ 组件 {sectionId} 未找到</span>
      </div>
    );
  }
  return <Component title={title} desc={getDesc(sectionId)} />;
}

Content.propTypes = {
  /** 区块 id */
  sectionId: PropTypes.string,
  /** 区块标题 */
  title: PropTypes.string,
};

// Left sidebar
function DemoSidebar({ activeSection, onSectionClick }) {
  return (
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
                  onClick={() => onSectionClick(section.id)}
                >
                  {section.title}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </aside>
  );
}

DemoSidebar.propTypes = {
  /** 当前激活区块 */
  activeSection: PropTypes.string,
  /** 区块点击回调 */
  onSectionClick: PropTypes.func,
};

// Right TOC
function DemoToc({ activeSection, onSectionClick }) {
  const idx = SECTIONS.findIndex(s => s.id === activeSection);
  const start = Math.max(0, idx - 2);
  const end = Math.min(SECTIONS.length, idx + 3);
  const nearby = SECTIONS.slice(start, end);

  return (
    <aside className="demo-toc">
      <div className="demo-toc-inner">
        <div className="demo-toc-title">当前导航</div>
        {nearby.map(s => (
          <button
            key={s.id}
            className={`demo-toc-link ${activeSection === s.id ? 'active' : ''}`}
            onClick={() => onSectionClick(s.id)}
          >
            <div className="demo-toc-link-title">{s.title}</div>
            {activeSection === s.id && (
              <div className="demo-toc-link-desc">{getDesc(s.id)}</div>
            )}
          </button>
        ))}
      </div>
    </aside>
  );
}

DemoToc.propTypes = {
  /** 当前激活区块 */
  activeSection: PropTypes.string,
  /** 区块点击回调 */
  onSectionClick: PropTypes.func,
};

// Main content area
function MainContent({ sectionRefs, loaded, visible, observe }) {
  return (
    <main className="demo-content">
      {SECTIONS.map(s => {
        const isLoaded = loaded.has(s.id);
        const isVisible = visible.has(s.id);
        return (
          <section
            key={s.id}
            id={s.id}
            data-section={s.id}
            ref={el => {
              sectionRefs.current[s.id] = el;
              if (el) observe(el, s.id);
            }}
            className="demo-section"
            style={{ scrollMarginTop: 80 }}
          >
            {isLoaded ? (
              <Suspense fallback={<SectionSkeleton title={s.title} />}>
                {isVisible && <Content sectionId={s.id} title={s.title} />}
              </Suspense>
            ) : (
              <SectionSkeleton title={s.title} />
            )}
          </section>
        );
      })}
    </main>
  );
}

MainContent.propTypes = {
  /** 区块 DOM refs */
  sectionRefs: PropTypes.object,
  /** 已加载区块集合 */
  loaded: PropTypes.instanceOf(Set),
  /** 可见区块集合 */
  visible: PropTypes.instanceOf(Set),
  /** 观察回调 */
  observe: PropTypes.func,
};

// ============== UIGallery ==============

export default function UIGallery() {
  const sectionRefs = useRef({});
  const [activeSection, setActiveSection] = useState('button');
  const { loaded, visible, observe, forceVisible } = useLazySections();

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
    // 提前触发 lazy chunk 加载（不影响 section 容器的 DOM）
    forceVisible(id);
    // section 容器从页面加载起就一直在 DOM 里，直接滚
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <DemoSidebar
        activeSection={activeSection}
        onSectionClick={handleSectionClick}
      />
      <MainContent
        sectionRefs={sectionRefs}
        loaded={loaded}
        visible={visible}
        observe={observe}
      />
      <DemoToc
        activeSection={activeSection}
        onSectionClick={handleSectionClick}
      />
    </>
  );
}
