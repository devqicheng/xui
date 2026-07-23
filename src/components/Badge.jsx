/**
 * Badge Component
 * Variants: default | accent | success | warning | danger | purple
 * Sizes: sm | md | lg
 * Radius: sm | md | pill
 * dot: show dot indicator
 *
 * Tag: clickable variant via `tag` prop
 */
export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  radius,
  dot,
  tag,
  className = '',
  ...props
}) {
  const cls = [
    'badge',
    `badge-${variant}`,
    `badge-${size}`,
    radius ? `badge-radius-${radius}` : '',
    dot ? 'badge-dot' : '',
    tag ? 'badge-tag' : '',
    className,
  ].filter(Boolean).join(' ');

  const inner = dot ? (
    <>
      <span className="badge-dot-indicator" />
      {children}
    </>
  ) : children;

  if (tag) {
    return <span className={cls} role="button" tabIndex={0} {...props}>{inner}</span>;
  }
  return <span className={cls} {...props}>{inner}</span>;
}
