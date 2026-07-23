import './Skeleton.css';

export default function Skeleton({
  variant = 'text',
  width,
  height,
  count = 1,
  className = '',
}) {
  const style = {
    ...(width ? { width } : {}),
    ...(height ? { height } : {}),
  };

  const items = Array.from({ length: count }, (_, i) => (
    <div
      key={i}
      className={`skeleton skeleton--${variant} ${className}`}
      style={style}
    />
  ));

  if (count === 1) return items[0];
  return <div className="skeleton-group">{items}</div>;
}

// 预设：卡片骨架
export function SkeletonCard({ lines = 3 }) {
  return (
    <div className="skeleton-card">
      <Skeleton variant="rect" height={160} className="skeleton-card-img" />
      <div className="skeleton-card-body">
        <Skeleton variant="text" width="70%" height={20} />
        {Array.from({ length: lines }, (_, i) => (
          <Skeleton
            key={i}
            variant="text"
            width={i === lines - 1 ? '60%' : '100%'}
            height={14}
          />
        ))}
      </div>
    </div>
  );
}

// 预设：头像+文字组合
export function SkeletonAvatar({ avatarSize = 40, lines = 2 }) {
  return (
    <div className="skeleton-avatar-row">
      <Skeleton variant="circle" width={avatarSize} height={avatarSize} />
      <div className="skeleton-avatar-text">
        <Skeleton variant="text" width={120} height={16} />
        <Skeleton variant="text" width={80} height={14} />
      </div>
    </div>
  );
}

// 预设：表格行骨架
export function SkeletonTable({ rows = 3, cols = 4 }) {
  return (
    <div className="skeleton-table">
      <div className="skeleton-table-header">
        {Array.from({ length: cols }, (_, i) => (
          <Skeleton key={i} variant="text" height={14} />
        ))}
      </div>
      {Array.from({ length: rows }, (_, ri) => (
        <div key={ri} className="skeleton-table-row">
          {Array.from({ length: cols }, (_, ci) => (
            <Skeleton
              key={ci}
              variant="text"
              width={ci === 0 ? '80%' : '60%'}
              height={14}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
