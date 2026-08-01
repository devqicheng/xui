/**
 * Card Component
 * Variants: default | elevated | outlined | glass
 * Padding: none | sm | md | lg | xl
 * Radius: sm | md | lg | xl | none
 * clickable: enables hover effect
 */
import PropTypes from 'prop-types';

const Card = ({
  children,
  variant = 'default',
  padding,
  radius,
  clickable,
  className = '',
  ...props
}) => {
  const cls = [
    'card',
    `card-${variant}`,
    padding ? `card-pad-${padding}` : '',
    radius ? `card-radius-${radius}` : '',
    clickable ? 'card-clickable' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cls} {...props}>
      {children}
    </div>
  );
};

Card.propTypes = {
  /** 卡片内容 */
  children: PropTypes.node,
  /** 卡片样式变体 */
  variant: PropTypes.oneOf(['default', 'elevated', 'outlined', 'glass']),
  /** 内边距 */
  padding: PropTypes.oneOf(['none', 'sm', 'md', 'lg', 'xl']),
  /** 圆角大小 */
  radius: PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'none']),
  /** 可点击卡片 */
  clickable: PropTypes.bool,
  /** 自定义类名 */
  className: PropTypes.string,
};

export default Card;
