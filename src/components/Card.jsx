/**
 * Card Component
 * Variants: default | elevated | outlined | glass
 * Padding: none | sm | md | lg | xl
 * Radius: sm | md | lg | xl | none
 * clickable: enables hover effect
 */
export default function Card({
  children,
  variant = 'default',
  padding,
  radius,
  clickable,
  className = '',
  ...props
}) {
  const cls = [
    'card',
    `card-${variant}`,
    padding ? `card-pad-${padding}` : '',
    radius ? `card-radius-${radius}` : '',
    clickable ? 'card-clickable' : '',
    className,
  ].filter(Boolean).join(' ');

  return <div className={cls} {...props}>{children}</div>;
}
