/**
 * Badge Component
 * Variants: default | accent | success | warning | danger | purple
 * Sizes: sm | md | lg
 * Radius: sm | md | pill
 * dot: show dot indicator
 *
 * Tag: clickable variant via `tag` prop
 */
import PropTypes from 'prop-types';

const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  radius,
  dot,
  tag,
  className = '',
  ...props
}) => {
  const cls = [
    'badge',
    `badge-${variant}`,
    `badge-${size}`,
    radius ? `badge-radius-${radius}` : '',
    dot ? 'badge-dot' : '',
    tag ? 'badge-tag' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = dot ? (
    <>
      <span className="badge-dot-indicator" />
      {children}
    </>
  ) : (
    children
  );

  if (tag) {
    return (
      <span className={cls} role="button" tabIndex={0} {...props}>
        {inner}
      </span>
    );
  }
  return (
    <span className={cls} {...props}>
      {inner}
    </span>
  );
};

Badge.propTypes = {
  /** 徽章内容 */
  children: PropTypes.node,
  /** 颜色变体 */
  variant: PropTypes.oneOf(['default', 'accent', 'success', 'warning', 'danger', 'purple']),
  /** 尺寸 */
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  /** 圆角样式 */
  radius: PropTypes.oneOf(['sm', 'md', 'pill']),
  /** 显示圆点指示器 */
  dot: PropTypes.bool,
  /** 可点击标签模式 */
  tag: PropTypes.bool,
  /** 自定义类名 */
  className: PropTypes.string,
};

export default Badge;
