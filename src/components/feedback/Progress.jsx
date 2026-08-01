/**
 * Progress Component
 * type: bar | circular
 * Variants: default | gradient | success | warning | danger
 * Sizes: sm | md | lg
 * Radius: sm | md | pill
 * striped: animated stripe overlay
 * label: show percentage label
 * color: override color (inline style)
 */
import PropTypes from 'prop-types';

const Progress = ({
  value = 0,
  max = 100,
  type = 'bar',
  variant = 'default',
  size = 'md',
  radius,
  striped,
  label,
  color,
  className = '',
}) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  // --- Circular ---
  if (type === 'circular') {
    const sizeMap = { sm: 48, md: 64, lg: 80 };
    const strokeMap = { sm: 4, md: 5, lg: 6 };
    const s = sizeMap[size] || 64;
    const stroke = strokeMap[size] || 5;
    const r = (s - stroke * 2) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - pct / 100);

    const fillColor = color || (variant === 'default' ? 'var(--accent)' : `var(--${variant})`);

    return (
      <div
        className={['progress-circle', `progress-circle-${size}`, className].filter(Boolean).join(' ')}
        style={{ width: s, height: s }}
      >
        <svg width={s} height={s} style={{ transform: 'rotate(-90deg)' }}>
          <circle className="progress-circle-track" cx={s / 2} cy={s / 2} r={r} strokeWidth={stroke} />
          <circle
            className="progress-circle-fill"
            cx={s / 2}
            cy={s / 2}
            r={r}
            stroke={fillColor}
            strokeWidth={stroke}
            strokeDasharray={circ}
            strokeDashoffset={offset}
          />
        </svg>
        {label && <span className="progress-circle-text">{Math.round(pct)}%</span>}
      </div>
    );
  }

  // --- Bar ---
  const trackCls = ['progress-track', radius ? `progress-radius-${radius}` : ''].filter(Boolean).join(' ');

  const fillCls = ['progress-fill', `progress-fill-${variant}`, striped ? 'progress-striped' : '']
    .filter(Boolean)
    .join(' ');

  const fillStyle = {
    width: `${pct}%`,
    ...(color ? { background: color } : {}),
  };

  return (
    <div className={['progress', `progress-${size}`, className].filter(Boolean).join(' ')}>
      {label && (
        <div className="progress-label">
          <span />
          <strong>{Math.round(pct)}%</strong>
        </div>
      )}
      <div className={trackCls}>
        <div className={fillCls} style={fillStyle} />
      </div>
    </div>
  );
};

Progress.propTypes = {
  /** 当前进度值 */
  value: PropTypes.number,
  /** 最大值 */
  max: PropTypes.number,
  /** 进度条类型 */
  type: PropTypes.oneOf(['bar', 'circular']),
  /** 颜色变体 */
  variant: PropTypes.oneOf(['default', 'gradient', 'success', 'warning', 'danger']),
  /** 尺寸 */
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  /** 圆角样式 */
  radius: PropTypes.oneOf(['sm', 'md', 'pill']),
  /** 条纹动画 */
  striped: PropTypes.bool,
  /** 显示百分比标签 */
  label: PropTypes.bool,
  /** 自定义颜色（覆盖 variant） */
  color: PropTypes.string,
  /** 自定义类名 */
  className: PropTypes.string,
};

export default Progress;
