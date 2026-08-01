/**
 * Button Component
 * Sizes: sm | md | lg | xl
 * Variants: primary | secondary | ghost | danger | outline | success
 * Borders: border-sm | border-md | border-lg
 * Modifiers: pill | block | icon
 */
import PropTypes from 'prop-types';

const Button = ({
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
}) => {
  const cls = [
    'btn',
    `btn-${size}`,
    `btn-${variant}`,
    border ? `btn-border-${border}` : '',
    pill ? 'btn-pill' : '',
    block ? 'btn-block' : '',
    icon ? 'btn-icon' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={cls} disabled={disabled} {...props}>
      {children}
    </button>
  );
};

Button.propTypes = {
  /** 按钮内容 */
  children: PropTypes.node,
  /** 按钮尺寸 */
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl']),
  /** 按钮样式变体 */
  variant: PropTypes.oneOf(['primary', 'secondary', 'ghost', 'danger', 'outline', 'success']),
  /** 边框宽度 */
  border: PropTypes.oneOf(['sm', 'md', 'lg']),
  /** 药丸形状 */
  pill: PropTypes.bool,
  /** 块级按钮 */
  block: PropTypes.bool,
  /** 图标按钮 */
  icon: PropTypes.bool,
  /** 禁用状态 */
  disabled: PropTypes.bool,
  /** 自定义类名 */
  className: PropTypes.string,
};

export default Button;
