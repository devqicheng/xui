import { useState, useEffect } from 'react';
import DocRenderer, { parseTableOfContents, docStyles } from '../components/DocRenderer';

/**
 * 通用文档组件 - 支持 Demo/Docs 切换
 * @param {string} componentName - 组件名称，用于加载对应的 MD 文档
 * @param {React.Component} DemoComponent - 示例展示组件
 * @param {string} title - 组件标题
 * @param {string} desc - 组件描述
 */
export default function DocSection({ componentName, DemoComponent, title, desc }) {
  const [content, setContent] = useState('');
  const [toc, setToc] = useState([]);
  const [activeTab, setActiveTab] = useState('demo');

  useEffect(() => {
    fetch(`/docs/${componentName}.md`)
      .then(res => res.text())
      .then(text => {
        setContent(text);
        setToc(parseTableOfContents(text));
      })
      .catch(err => {
        console.warn(`No doc found for ${componentName}:`, err);
        setContent('');
      });
  }, [componentName]);

  return (
    <>
      <style>{docStyles}</style>
      <div className="doc-section">
        {/* Section Header */}
        <h2 className="demo-section-title">{title}</h2>
        <p className="demo-section-desc">{desc}</p>

        {/* Tab Switcher */}
        {content && (
          <div className="doc-tabs">
            <button
              className={`doc-tab ${activeTab === 'demo' ? 'active' : ''}`}
              onClick={() => setActiveTab('demo')}
            >
              示例
            </button>
            <button
              className={`doc-tab ${activeTab === 'docs' ? 'active' : ''}`}
              onClick={() => setActiveTab('docs')}
            >
              文档
            </button>
          </div>
        )}

        {/* Demo View */}
        {(!content || activeTab === 'demo') && DemoComponent && (
          <DemoComponent title={title} desc={desc} />
        )}

        {/* Docs View */}
        {activeTab === 'docs' && content && (
          <div className="doc-docs-view">
            {/* TOC Sidebar */}
            {toc.length > 0 && (
              <div className="doc-toc-sidebar">
                <div className="doc-toc-title">目录</div>
                {toc.map((item, i) => (
                  <a key={i} href={`#${item.id}`} className="doc-toc-item">
                    {item.text}
                  </a>
                ))}
              </div>
            )}

            {/* Content */}
            <div className="doc-content-area">
              <DocRenderer content={content} />
            </div>
          </div>
        )}
      </div>

      <style>{`
        .doc-section {
          margin-bottom: 48px;
        }

        .doc-tabs {
          display: flex;
          gap: 4px;
          margin-bottom: 24px;
          padding: 4px;
          background: var(--bg3);
          border-radius: var(--radius-md);
          width: fit-content;
          border: 1px solid var(--card-border);
        }

        .doc-tab {
          padding: 8px 20px;
          font-size: 13px;
          font-weight: 500;
          color: var(--muted);
          background: transparent;
          border: none;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all 0.15s;
        }

        .doc-tab:hover {
          color: var(--text);
        }

        .doc-tab.active {
          background: var(--card);
          color: var(--accent);
          box-shadow: var(--shadow-sm);
          font-weight: 600;
        }

        .doc-docs-view {
          display: flex;
          gap: 32px;
        }

        .doc-toc-sidebar {
          width: 200px;
          flex-shrink: 0;
          position: sticky;
          top: 80px;
          max-height: calc(100vh - 100px);
          overflow-y: auto;
          padding: 16px;
          background: var(--bg2);
          border-radius: var(--radius-md);
          border: 1px solid var(--card-border);
        }

        .doc-toc-sidebar .doc-toc-title {
          font-size: 11px;
          font-weight: 600;
          color: var(--muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 12px;
        }

        .doc-toc-sidebar .doc-toc-item {
          display: block;
          padding: 6px 8px;
          font-size: 13px;
          color: var(--text2);
          text-decoration: none;
          transition: all 0.15s;
          border-radius: var(--radius-sm);
        }

        .doc-toc-sidebar .doc-toc-item:hover {
          color: var(--accent);
          background: var(--accent-light);
        }

        .doc-content-area {
          flex: 1;
          min-width: 0;
        }

        @media (max-width: 768px) {
          .doc-docs-view {
            flex-direction: column;
          }
          .doc-toc-sidebar {
            width: 100%;
            position: static;
            max-height: none;
          }
        }
      `}</style>
    </>
  );
}
