import { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import SectionSkeleton from './components/SectionSkeleton';
import { CATEGORIES, SECTIONS, getDesc } from './config/sections.jsx';
import { useLazySections, SECTION_COMPONENTS } from './hooks/useLazySections';
import './App.css';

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

// Main content area
function MainContent({ sectionRefs, loaded, visible, observe, onSectionClick }) {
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

// ============== App ==============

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
    if (window.location.pathname !== '/') {
      navigate('/');
    }
    setTimeout(() => {
      sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <Routes>
      <Route path="/" element={
        <div className="demo-page">
          <Navbar sections={SECTIONS} onSectionClick={handleSectionClick} />
          <div className="demo-main">
            <DemoSidebar
              activeSection={activeSection}
              onSectionClick={handleSectionClick}
            />
            <MainContent
              sectionRefs={sectionRefs}
              loaded={loaded}
              visible={visible}
              observe={observe}
              onSectionClick={handleSectionClick}
            />
            <DemoToc
              activeSection={activeSection}
              onSectionClick={handleSectionClick}
            />
          </div>
        </div>
      } />
    </Routes>
  );
}
