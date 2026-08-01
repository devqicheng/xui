// ============================================================
// components/business/DocSection.jsx — 通用文档区块组件
// 宪章 7.1/7.3：文档加载用异步 fetch（带错误兜底），不阻塞主线程；
// 样式见 DocRenderer.css（宪章 5.2）。
// ============================================================
import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import DocRenderer, { parseTableOfContents } from '../common/DocRenderer';

/**
 * 通用文档组件 - 支持 Demo/Docs 切换
 * @param {object} props - 组件属性
 * @returns {JSX.Element}
 */
export default function DocSection({ componentName, DemoComponent, title, desc }) {
  const [content, setContent] = useState('');
  const [toc, setToc] = useState([]);
  const [activeTab, setActiveTab] = useState('demo');

  // 异步加载 MD 文档（宪章 7.1：fetch 异步，不阻塞渲染）
  useEffect(() => {
    let cancelled = false;
    fetch(`/docs/${componentName}.md`)
      .then((res) => res.text())
      .then((text) => {
        if (cancelled) return;
        setContent(text);
        setToc(parseTableOfContents(text));
      })
      .catch(() => {
        if (cancelled) return;
        // TODO: 文档缺失时静默降级为纯 Demo 模式
        setContent('');
      });
    return () => {
      cancelled = true;
    };
  }, [componentName]);

  return (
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
  );
}

DocSection.propTypes = {
  /** 组件名称（用于加载对应 MD 文档） */
  componentName: PropTypes.string.isRequired,
  /** 示例展示组件 */
  DemoComponent: PropTypes.elementType,
  /** 组件标题 */
  title: PropTypes.string,
  /** 组件描述 */
  desc: PropTypes.string,
};
