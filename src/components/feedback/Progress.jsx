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
export default function Progress({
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
}) {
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

    // color takes precedence; for 'default' variant, use accent
    const fillColor = color || (variant === 'default' ? 'var(--accent)' : `var(--${variant})`);

    return (
      <div
        className={['progress-circle', `progress-circle-${size}`, className].filter(Boolean).join(' ')}
        style={{ width: s, height: s }}
      >
        <svg width={s} height={s} style={{ transform: 'rotate(-90deg)' }}>
          <circle
            className="progress-circle-track"
            cx={s / 2} cy={s / 2} r={r}
            strokeWidth={stroke}
          />
          <circle
            className="progress-circle-fill"
            cx={s / 2} cy={s / 2} r={r}
            stroke={fillColor}
            strokeWidth={stroke}
            strokeDasharray={circ}
            strokeDashoffset={offset}
          />
        </svg>
        {label && (
          <span className="progress-circle-text">{Math.round(pct)}%</span>
        )}
      </div>
    );
  }

  // --- Bar ---
  const trackCls = [
    'progress-track',
    radius ? `progress-radius-${radius}` : '',
  ].filter(Boolean).join(' ');

  const fillCls = [
    'progress-fill',
    `progress-fill-${variant}`,
    striped ? 'progress-striped' : '',
  ].filter(Boolean).join(' ');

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
}
