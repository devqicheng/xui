import './Loading.css';

export default function Loading({
  size = 'md',
  text,
  overlay = false,
  color,
}) {
  const style = color ? { '--loading-color': color } : {};

  if (size === 'fullscreen') {
    return (
      <div className="loading-fullscreen" style={style}>
        <div className="loading-fullscreen-inner">
          <div className="loading-ring loading-ring--lg">
            <div className="loading-ring-core" />
          </div>
          {text && <span className="loading-text loading-text--lg">{text}</span>}
        </div>
      </div>
    );
  }

  if (overlay) {
    return (
      <div className="loading-overlay" style={style}>
        <div className="loading-overlay-inner">
          <div className="loading-ring loading-ring--md" />
          {text && <span className="loading-text">{text}</span>}
        </div>
      </div>
    );
  }

  return (
    <div className={`loading loading--${size}`} style={style}>
      {size === 'sm' ? (
        <div className="loading-dot" />
      ) : size === 'lg' ? (
        <div className="loading-ring loading-ring--lg">
          <div className="loading-ring-core" />
        </div>
      ) : (
        <div className="loading-ring loading-ring--md">
          <div className="loading-ring-core" />
        </div>
      )}
      {text && <span className="loading-text">{text}</span>}
    </div>
  );
}
