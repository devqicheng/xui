import PropTypes from 'prop-types';
import './Divider.css';

const Divider = ({
  direction = 'horizontal',
  dashed = false,
  plain = false,
  orientation = 'center',
  children,
}) => {
  if (direction === 'vertical') {
    return <div className="divider divider-vertical" />;
  }

  return (
    <div className={`divider divider-horizontal ${dashed ? 'divider-dashed' : ''}`}>
      {children ? (
        <span className={`divider-text divider-text-${orientation}`}>
          {!plain && <span className="divider-inner-text">{children}</span>}
          {plain && children}
        </span>
      ) : null}
    </div>
  );
};

Divider.propTypes = {
  /** 分隔线方向 */
  direction: PropTypes.oneOf(['horizontal', 'vertical']),
  /** 虚线样式 */
  dashed: PropTypes.bool,
  /** 纯文本模式 */
  plain: PropTypes.bool,
  /** 文案对齐方式 */
  orientation: PropTypes.oneOf(['left', 'center', 'right']),
  /** 文案内容 */
  children: PropTypes.node,
};

export default Divider;
