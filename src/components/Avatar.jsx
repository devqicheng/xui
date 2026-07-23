import './Avatar.css';

export default function Avatar({
  src,
  alt = '',
  name,
  size = 'md',
  shape = 'circle',
  status,
  badge,
}) {
  const initials = name
    ? name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : '';

  return (
    <div className={`avatar avatar-${size} avatar-${shape}`}>
      {src ? (
        <img src={src} alt={alt || name || '头像'} className="avatar-img" />
      ) : (
        <div className="avatar-fallback">
          {initials || <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>}
        </div>
      )}

      {status && (
        <span className={`avatar-status avatar-status-${status}`} />
      )}

      {badge !== undefined && (
        <span className="avatar-badge">{badge}</span>
      )}
    </div>
  );
}

// Avatar Group
export function AvatarGroup({ children, max = 4, size = 'md' }) {
  const childArray = Array.isArray(children) ? children : [children];
  const visible = childArray.slice(0, max);
  const remaining = childArray.length - max;

  return (
    <div className="avatar-group">
      {visible.map((child, i) => (
        <div key={i} className="avatar-group-item" style={{ zIndex: visible.length - i }}>
          {child}
        </div>
      ))}
      {remaining > 0 && (
        <div className={`avatar avatar-${size} avatar-circle avatar-group-more`}>
          <span>+{remaining}</span>
        </div>
      )}
    </div>
  );
}
