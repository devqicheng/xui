import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-css';
import Icon from './Icon';
import './ComponentShowcase.css';

const ComponentShowcase = ({ title, description, whenToUse, code, children }) => {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef(null);

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="showcase">
      {/* Header */}
      <div className="showcase-header">
        <h3 className="showcase-title">{title}</h3>
        {description && <p className="showcase-desc">{description}</p>}
        {whenToUse && (
          <div className="showcase-when">
            <span className="showcase-when-label">何时使用</span>
            <span className="showcase-when-text">{whenToUse}</span>
          </div>
        )}
      </div>

      {/* Demo */}
      <div className="showcase-demo">{children}</div>

      {/* Code block */}
      <div className="showcase-code">
        <button className={`showcase-copy ${copied ? 'copied' : ''}`} onClick={handleCopy} title="复制代码">
          {copied ? (
            <>
              <Icon name="check" size={14} />
              已复制
            </>
          ) : (
            <>
              <Icon name="copy" size={14} />
              复制
            </>
          )}
        </button>
        <pre className="showcase-pre">
          <code ref={codeRef} className={`language-${detectLang(code)}`}>
            {code}
          </code>
        </pre>
      </div>
    </div>
  );
};

ComponentShowcase.propTypes = {
  /** 标题 */
  title: PropTypes.string,
  /** 描述 */
  description: PropTypes.string,
  /** 使用场景 */
  whenToUse: PropTypes.string,
  /** 代码片段 */
  code: PropTypes.string.isRequired,
  /** 展示内容 */
  children: PropTypes.node,
};

export default ComponentShowcase;

// 检测代码语言
function detectLang(code) {
  const trimmed = code.trim();
  if (trimmed.includes('className=') || trimmed.includes('</') || trimmed.includes('React')) {
    return 'jsx';
  }
  if (trimmed.includes(': ') && (trimmed.includes('{') || trimmed.includes(';'))) {
    return 'css';
  }
  return 'jsx';
}
