import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { marked } from 'marked';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-json';
import './DocRenderer.css';

// 配置 marked
marked.setOptions({
  renderer: createRenderer(),
  gfm: true,
  breaks: false,
});

// 自定义渲染器
function createRenderer() {
  const renderer = new marked.Renderer();

  renderer.code = function (code, language) {
    const lang = language || 'jsx';
    const grammar = Prism.languages[lang] || Prism.languages.jsx;
    const highlighted = Prism.highlight(code, grammar, lang);
    return `<pre class="doc-code-block"><code class="language-${lang}">${highlighted}</code></pre>`;
  };

  renderer.codespan = function (code) {
    return `<code class="doc-inline-code">${code}</code>`;
  };

  renderer.table = function (header, body) {
    return `<div class="doc-table-wrapper"><table class="doc-table"><thead>${header}</thead><tbody>${body}</tbody></table></div>`;
  };

  return renderer;
}

// 解析目录
export function parseTableOfContents(markdown) {
  const toc = [];
  const regex = /^##\s+(.+)$/gm;
  let match;
  while ((match = regex.exec(markdown)) !== null) {
    toc.push({
      level: 2,
      text: match[1],
      id: match[1].toLowerCase().replace(/\s+/g, '-'),
    });
  }
  return toc;
}

// MD 渲染组件
const DocRenderer = ({ content, className = '' }) => {
  const [html, setHtml] = useState('');

  useEffect(() => {
    if (content) {
      const result = marked.parse(content);
      setHtml(result);
    }
  }, [content]);

  return <div className={`doc-content ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
};

DocRenderer.propTypes = {
  /** Markdown 内容 */
  content: PropTypes.string,
  /** 自定义类名 */
  className: PropTypes.string,
};

export default DocRenderer;

// 代码块样式
export const docStyles = `
.doc-content {
  font-size: 14px;
  line-height: 1.8;
  color: var(--text);
}

.doc-content h1 {
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 24px;
  padding-bottom: 12px;
  border-bottom: 2px solid var(--card-border);
  color: var(--text);
}

.doc-content h2 {
  font-size: 20px;
  font-weight: 600;
  margin: 32px 0 16px;
  padding-top: 16px;
  color: var(--text);
  border-top: 1px solid var(--card-border);
}

.doc-content h2:first-of-type {
  margin-top: 0;
  padding-top: 0;
  border-top: none;
}

.doc-content h3 {
  font-size: 16px;
  font-weight: 600;
  margin: 24px 0 12px;
  color: var(--text);
}

.doc-content p {
  margin: 0 0 16px;
  color: var(--text2);
}

.doc-content ul, .doc-content ol {
  margin: 0 0 16px;
  padding-left: 24px;
  color: var(--text2);
}

.doc-content li {
  margin-bottom: 8px;
}

.doc-content strong {
  font-weight: 600;
  color: var(--text);
}

.doc-content a {
  color: var(--accent);
  text-decoration: none;
}

.doc-content a:hover {
  text-decoration: underline;
}

/* Inline code */
.doc-inline-code {
  padding: 2px 6px;
  background: var(--bg3);
  border-radius: 4px;
  font-family: 'SF Mono', Consolas, monospace;
  font-size: 13px;
  color: var(--danger);
}

/* Code block */
.doc-code-block {
  margin: 16px 0;
  padding: 16px 20px;
  background: var(--bg2);
  border-radius: var(--radius-md);
  border: 1px solid var(--card-border);
  overflow-x: auto;
}

.doc-code-block code {
  font-family: 'SF Mono', Consolas, monospace;
  font-size: 13px;
  line-height: 1.6;
}

/* Table */
.doc-table-wrapper {
  margin: 16px 0;
  overflow-x: auto;
}

.doc-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.doc-table th,
.doc-table td {
  padding: 10px 14px;
  border: 1px solid var(--card-border);
  text-align: left;
}

.doc-table th {
  background: var(--bg2);
  font-weight: 600;
  color: var(--text);
}

.doc-table td {
  color: var(--text2);
}

/* TOC */
.doc-toc {
  padding: 16px;
  background: var(--bg2);
  border-radius: var(--radius-md);
  margin-bottom: 24px;
}

.doc-toc-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.doc-toc-item {
  display: block;
  padding: 6px 0;
  font-size: 13px;
  color: var(--text2);
  text-decoration: none;
  transition: color 0.15s;
}

.doc-toc-item:hover {
  color: var(--accent);
}
`;
