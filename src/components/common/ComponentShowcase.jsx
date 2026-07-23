import { useState, useEffect, useRef } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-css';
import './ComponentShowcase.css';

export default function ComponentShowcase({
  title,
  description,
  whenToUse,
  code,
  children,
}) {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef(null);

  // 语法高亮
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
    } catch (err) {
      // Fallback for older browsers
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
        {description && (
          <p className="showcase-desc">{description}</p>
        )}
        {whenToUse && (
          <div className="showcase-when">
            <span className="showcase-when-label">何时使用</span>
            <span className="showcase-when-text">{whenToUse}</span>
          </div>
        )}
      </div>

      {/* Demo */}
      <div className="showcase-demo">
        {children}
      </div>

      {/* Code block */}
      <div className="showcase-code">
        <button
          className={`showcase-copy ${copied ? 'copied' : ''}`}
          onClick={handleCopy}
          title="复制代码"
        >
          {copied ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              已复制
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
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
}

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
