/**
 * Button Component
 * Sizes: sm | md | lg | xl
 * Variants: primary | secondary | ghost | danger | outline | success
 * Borders: border-sm | border-md | border-lg
 * Modifiers: pill | block | icon
 */
export default function Button({
  children,
  size = 'md',
  variant = 'primary',
  border,
  pill,
  block,
  icon,
  disabled,
  className = '',
  ...props
}) {
  const cls = [
    'btn',
    `btn-${size}`,
    `btn-${variant}`,
    border ? `btn-border-${border}` : '',
    pill ? 'btn-pill' : '',
    block ? 'btn-block' : '',
    icon ? 'btn-icon' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button className={cls} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
