// ============================================================
// components/common/DocRenderer.jsx — Markdown 文档渲染器
// 宪章 7.2：marked 解析为异步流程（fetch 文档由调用方负责）；
// 排版样式见 DocRenderer.css（宪章 5.2，样式不内嵌 JS 字符串）。
// ============================================================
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

// 自定义渲染器（代码高亮 + 表格容器）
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

/**
 * 解析 Markdown 目录（## 标题）
 * @param {string} markdown - Markdown 原文
 * @returns {Array<{level: number, text: string, id: string}>}
 */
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

/**
 * MD 渲染组件
 * @param {object} props - 组件属性
 * @returns {JSX.Element}
 */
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
