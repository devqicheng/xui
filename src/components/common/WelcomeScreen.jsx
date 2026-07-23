import { useState, useEffect } from 'react';
import './WelcomeScreen.css';

const MIN_SHOW_MS = 1800; // 至少显示1.8秒

export default function WelcomeScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0); // 0 = loading, 1 = ready

  useEffect(() => {
    // Animate progress bar
    const start = Date.now();
    let raf;
    const tick = () => {
      const elapsed = Date.now() - start;
      const p = Math.min(100, (elapsed / MIN_SHOW_MS) * 100);
      setProgress(p);
      if (p < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setPhase(1);
        setTimeout(onDone, 500); // 暂停展示 ready 状态
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <div className={`welcome ${phase === 1 ? 'welcome--out' : ''}`} aria-live="polite">
      <div className="welcome-inner">
        {/* Logo */}
        <div className="welcome-logo">
          <div className="welcome-logo-ring" />
          <div className="welcome-logo-core">X</div>
        </div>

        {/* Brand */}
        <div className="welcome-brand">
          <h1 className="welcome-title">X UI</h1>
          <p className="welcome-sub">组件库 · 简洁优雅 · 性能优先</p>
        </div>

        {/* Progress */}
        <div className="welcome-progress-wrap">
          <div className="welcome-progress-track">
            <div
              className="welcome-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="welcome-progress-label">
            {progress < 30 ? '初始化核心…' : progress < 60 ? '加载组件…' : progress < 90 ? '编译样式…' : '准备就绪'}
          </span>
        </div>
      </div>
    </div>
  );
}
